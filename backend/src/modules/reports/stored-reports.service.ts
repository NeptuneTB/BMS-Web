import {
  BadRequestException,
  Inject,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import type { AuthUser } from '../../common/auth/auth-user.ts';
import {
  extOf,
  matchesFileSignature,
  mimeForName,
} from '../../common/validators/file-type.validator.ts';
import { appConfig } from '../../config/app.config.ts';
import { PrismaService } from '../../database/prisma.service.ts';
import type {
  DeviceCategory,
  StoredReport,
  StoredReportFormat,
} from '../../generated/prisma/client.ts';
import {
  FILE_STORAGE,
  type FileStorageService,
} from '../../integrations/file-storage/file-storage.interface.ts';
import { buildStorageKey } from '../../integrations/file-storage/storage-key.util.ts';
import { AuditLogsService } from '../audit-logs/audit-logs.service.ts';
import {
  sanitizeName,
  type UploadedFileLike,
} from '../attachments/attachments.service.ts';

export const STORED_CATEGORIES = [
  'ups',
  'battery',
  'chiller',
  'electrical',
] as const satisfies readonly DeviceCategory[];
const FORMATS = ['pdf', 'xlsx'] as const satisfies readonly StoredReportFormat[];

export type StoredReportDto = {
  id: string;
  cat: DeviceCategory;
  format: StoredReportFormat;
  name: string;
  size: number;
  uploadedBy: string;
  uploadedAt: string;
  updatedAt: string;
};

const HISTORY_DEFAULT_LIMIT = 20;
const HISTORY_MAX_LIMIT = 100;
const MAX_NAME_LENGTH = 200;

/**
 * Clean a display name typed by the user (JSON body, already UTF-8): drop any path and control characters.
 * Not sanitizeName(): that one re-decodes multer's latin1 file names and would garble Thai text here.
 */
export function cleanDisplayName(raw: string) {
  const name = raw.split(/[\\/]/).pop() ?? '';
  // eslint-disable-next-line no-control-regex
  return name.replace(/[\u0000-\u001f\u007f"]/g, '').trim();
}

/** Validates the :cat route value */
export function parseCat(v: string): DeviceCategory {
  if (!(STORED_CATEGORIES as readonly string[]).includes(v))
    throw new BadRequestException('หมวดอุปกรณ์ไม่ถูกต้อง');
  return v as DeviceCategory;
}

type WithUploader = StoredReport & { uploadedBy: { username: string } };
const WITH_UPLOADER = { uploadedBy: { select: { username: true } } } as const;

const toDto = (r: WithUploader): StoredReportDto => ({
  id: r.id,
  cat: r.cat,
  format: r.format,
  name: r.originalName,
  size: r.sizeBytes,
  uploadedBy: r.uploadedBy.username,
  uploadedAt: r.createdAt.toISOString(),
  updatedAt: r.updatedAt.toISOString(),
});

/**
 * Report files kept on the NAS per category. The date/time of an item is its real upload time
 * (created_at); editing replaces the file in place (old file removed) or renames it.
 */
@Injectable()
export class StoredReportsService {
  private readonly logger = new Logger('StoredReports');

  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditLogsService,
    @Inject(FILE_STORAGE) private readonly storage: FileStorageService,
  ) {}

  /** Checks size, extension (pdf / xlsx) and magic bytes; the format comes from the extension */
  private checkFile(file: UploadedFileLike | undefined) {
    if (!file?.buffer?.length) throw new BadRequestException('ไม่พบไฟล์');
    if (file.size > appConfig.maxUploadMb * 1024 * 1024)
      throw new BadRequestException(
        `ไฟล์ต้องไม่เกิน ${appConfig.maxUploadMb} MB`,
      );
    const name = sanitizeName(file.originalname);
    const ext = extOf(name);
    const format = FORMATS.find((f) => f === ext);
    const mime = mimeForName(name);
    if (!format || !mime)
      throw new BadRequestException('ไฟล์ต้องเป็นนามสกุล .pdf หรือ .xlsx');
    if (!matchesFileSignature(file.buffer, mime))
      throw new BadRequestException('เนื้อไฟล์ไม่ตรงกับนามสกุลไฟล์');
    return { name, format, mime, buffer: file.buffer };
  }

  private async find(id: string) {
    const row = await this.prisma.storedReport.findUnique({
      where: { id },
      include: WITH_UPLOADER,
    });
    if (!row) throw new NotFoundException('ไม่พบไฟล์รายงาน');
    return row;
  }

  private async deleteObjectQuietly(key: string) {
    await this.storage
      .deleteObject({ key })
      .catch((e) =>
        this.logger.error(`ลบไฟล์ ${key} ไม่สำเร็จ: ${String(e)}`),
      );
  }

  /** Upload: write to NAS, then record the row (the upload time is set by the database) */
  async upload(
    cat: DeviceCategory,
    file: UploadedFileLike | undefined,
    actor: AuthUser,
  ): Promise<StoredReportDto> {
    const f = this.checkFile(file);
    const key = buildStorageKey('reports', cat, f.format);
    const stored = await this.storage.putObject({
      key,
      body: f.buffer,
      contentType: f.mime,
    });
    try {
      const row = await this.prisma.storedReport.create({
        data: {
          cat,
          format: f.format,
          originalName: f.name,
          mimeType: f.mime,
          sizeBytes: stored.size,
          storageKey: key,
          checksumSha256: stored.checksumSha256 ?? '',
          uploadedById: actor.id,
        },
        include: WITH_UPLOADER,
      });
      await this.audit.record({
        actor: actor.username,
        action: 'report.store',
        entityType: 'stored-report',
        entityId: row.id,
        detail: { cat, format: f.format, name: f.name, size: stored.size },
      });
      return toDto(row);
    } catch (e) {
      await this.deleteObjectQuietly(key);
      throw e;
    }
  }

  /**
   * Upload history of a category: every stored file, newest upload first.
   * Keyset paging on createdAt (pass the previous page's nextBefore as `before`).
   */
  async history(
    cat: DeviceCategory,
    limit = HISTORY_DEFAULT_LIMIT,
    before?: string,
  ): Promise<{ items: StoredReportDto[]; nextBefore: string | null }> {
    const take = Math.min(
      Math.max(Math.trunc(limit) || HISTORY_DEFAULT_LIMIT, 1),
      HISTORY_MAX_LIMIT,
    );
    let cursor: Date | undefined;
    if (before !== undefined) {
      cursor = new Date(before);
      if (Number.isNaN(cursor.getTime()))
        throw new BadRequestException('before ต้องเป็นวันเวลา (ISO)');
    }
    const rows = await this.prisma.storedReport.findMany({
      where: { cat, ...(cursor ? { createdAt: { lt: cursor } } : {}) },
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      take: take + 1,
      include: WITH_UPLOADER,
    });
    const page = rows.slice(0, take);
    return {
      items: page.map(toDto),
      nextBefore:
        rows.length > take ? page[page.length - 1].createdAt.toISOString() : null,
    };
  }

  /** Open a stored file as a stream */
  async open(id: string) {
    const row = await this.find(id);
    try {
      return {
        meta: row,
        stream: await this.storage.getObject({ key: row.storageKey }),
      };
    } catch {
      this.logger.error(`ไม่พบไฟล์บน NAS: ${row.storageKey}`);
      throw new NotFoundException('ไม่พบไฟล์บนที่เก็บไฟล์');
    }
  }

  /** Rename: the display name always keeps the file's own extension */
  async rename(id: string, rawName: string, actor: AuthUser) {
    const row = await this.find(id);
    const base = cleanDisplayName(String(rawName ?? ''))
      .replace(/\.(pdf|xlsx)$/i, '')
      .replace(/[.\s]+$/, '');
    if (!base) throw new BadRequestException('ชื่อไฟล์ต้องไม่ว่าง');
    const name = `${base}.${row.format}`;
    if (name.length > MAX_NAME_LENGTH)
      throw new BadRequestException(`ชื่อไฟล์ยาวเกิน ${MAX_NAME_LENGTH} ตัวอักษร`);
    const updated = await this.prisma.storedReport.update({
      where: { id },
      data: { originalName: name },
      include: WITH_UPLOADER,
    });
    await this.audit.record({
      actor: actor.username,
      action: 'report.rename',
      entityType: 'stored-report',
      entityId: id,
      detail: { from: row.originalName, to: name },
    });
    return toDto(updated);
  }

  /** Replace the file in place: the row (and its upload time) stays, the old file is removed */
  async replace(
    id: string,
    file: UploadedFileLike | undefined,
    actor: AuthUser,
  ) {
    const row = await this.find(id);
    const f = this.checkFile(file);
    const key = buildStorageKey('reports', row.cat, f.format);
    const stored = await this.storage.putObject({
      key,
      body: f.buffer,
      contentType: f.mime,
    });
    let updated: WithUploader;
    try {
      updated = await this.prisma.storedReport.update({
        where: { id },
        data: {
          format: f.format,
          originalName: f.name,
          mimeType: f.mime,
          sizeBytes: stored.size,
          storageKey: key,
          checksumSha256: stored.checksumSha256 ?? '',
        },
        include: WITH_UPLOADER,
      });
    } catch (e) {
      await this.deleteObjectQuietly(key);
      throw e;
    }
    await this.deleteObjectQuietly(row.storageKey);
    await this.audit.record({
      actor: actor.username,
      action: 'report.replace',
      entityType: 'stored-report',
      entityId: id,
      detail: { from: row.originalName, to: f.name, size: stored.size },
    });
    return toDto(updated);
  }

  /** Delete permanently: the row and the file on the NAS */
  async remove(id: string, actor: AuthUser) {
    const row = await this.find(id);
    await this.prisma.storedReport.delete({ where: { id } });
    await this.deleteObjectQuietly(row.storageKey);
    await this.audit.record({
      actor: actor.username,
      action: 'report.delete',
      entityType: 'stored-report',
      entityId: id,
      detail: { cat: row.cat, name: row.originalName },
    });
  }
}
