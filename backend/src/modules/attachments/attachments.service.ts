import {
  BadRequestException,
  Inject,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import type { AuthUser } from '../../common/auth/auth-user.ts';
import {
  IMAGE_MIMES,
  matchesFileSignature,
  mimeForName,
} from '../../common/validators/file-type.validator.ts';
import { appConfig } from '../../config/app.config.ts';
import type {
  Attachment,
  AttachmentKind,
} from '../../generated/prisma/client.ts';
import {
  FILE_STORAGE,
  type FileStorageService,
} from '../../integrations/file-storage/file-storage.interface.ts';
import { buildStorageKey } from '../../integrations/file-storage/storage-key.util.ts';
import { AuditLogsService } from '../audit-logs/audit-logs.service.ts';
import { AttachmentsRepository } from './attachments.repository.ts';
import type { AttachmentDto } from './entities/attachment.entity.ts';

export type UploadedFileLike = {
  originalname: string;
  buffer: Buffer;
  size: number;
};

/** 'image' | 'file' (หน้าเว็บ) -> IMAGE | FILE (ฐานข้อมูล) */
export function parseKind(
  kind: string | undefined,
): AttachmentKind | undefined {
  if (kind === undefined || kind === '') return undefined;
  if (kind === 'image') return 'IMAGE';
  if (kind === 'file') return 'FILE';
  throw new BadRequestException('ชนิดไฟล์แนบต้องเป็น image หรือ file');
}

const toDto = (a: Attachment): AttachmentDto => ({
  id: a.id,
  name: a.originalName,
  mime: a.mimeType,
  size: a.sizeBytes,
});

/** ไฟล์แนบของ Request: metadata ใน PostgreSQL, ตัวไฟล์บน NAS (ADR-0004) */
@Injectable()
export class AttachmentsService {
  private readonly logger = new Logger('Attachments');

  constructor(
    private readonly repo: AttachmentsRepository,
    private readonly audit: AuditLogsService,
    @Inject(FILE_STORAGE) private readonly storage: FileStorageService,
  ) {}

  async list(requestId: string, kind?: string) {
    await this.assertRequest(requestId);
    return (await this.repo.findByRequest(requestId, parseKind(kind))).map(
      toDto,
    );
  }

  /** อัปโหลด: ตรวจนามสกุล (allowlist) + magic bytes + ขนาด → เขียนลง NAS → บันทึก metadata */
  async upload(
    requestId: string,
    kindParam: string,
    file: UploadedFileLike | undefined,
    actor: AuthUser,
  ) {
    const kind = parseKind(kindParam);
    if (!kind) throw new BadRequestException('ต้องระบุชนิดไฟล์แนบ');
    if (!file?.buffer?.length) throw new BadRequestException('ไม่พบไฟล์');
    await this.assertRequest(requestId);
    if (file.size > appConfig.maxUploadMb * 1024 * 1024)
      throw new BadRequestException(`ไฟล์ต้องไม่เกิน ${appConfig.maxUploadMb} MB`);
    const name = sanitizeName(file.originalname);
    const mime = mimeForName(name);
    if (!mime)
      throw new BadRequestException(
        'ไม่รองรับไฟล์ชนิดนี้ (รองรับ JPG / PNG / WEBP / PDF / Word / Excel / PowerPoint / CSV / TXT)',
      );
    if (kind === 'IMAGE' && !IMAGE_MIMES.includes(mime))
      throw new BadRequestException('รูปภาพต้องเป็น JPG / PNG / WEBP');
    if (!matchesFileSignature(file.buffer, mime))
      throw new BadRequestException('เนื้อไฟล์ไม่ตรงกับนามสกุลไฟล์');

    const ext = name.toLowerCase().split('.').pop() ?? '';
    const key = buildStorageKey('requests', requestId, ext);
    const stored = await this.storage.putObject({
      key,
      body: file.buffer,
      contentType: mime,
    });
    try {
      const a = await this.repo.create({
        requestId,
        kind,
        originalName: name,
        mimeType: mime,
        sizeBytes: stored.size,
        storageKey: key,
        checksumSha256: stored.checksumSha256 ?? '',
        uploadedById: actor.id,
      });
      await this.audit.record({
        actor: actor.username,
        action: 'attachment.upload',
        entityType: 'request',
        entityId: requestId,
        detail: { attachmentId: a.id, name, size: stored.size },
      });
      return toDto(a);
    } catch (e) {
      await this.storage.deleteObject({ key }).catch(() => undefined); // บันทึก metadata ไม่สำเร็จ → ลบไฟล์ทิ้ง ไม่ให้ค้างบน NAS
      throw e;
    }
  }

  /** เปิดไฟล์เป็น stream */
  async open(requestId: string, attachmentId: string) {
    const a = await this.repo.findOne(requestId, attachmentId);
    if (!a) throw new NotFoundException('ไม่พบไฟล์แนบ');
    try {
      return {
        meta: a,
        stream: await this.storage.getObject({ key: a.storageKey }),
      };
    } catch {
      this.logger.error(`ไม่พบไฟล์บน NAS: ${a.storageKey}`);
      throw new NotFoundException('ไม่พบไฟล์บนที่เก็บไฟล์');
    }
  }

  async remove(requestId: string, attachmentId: string, actor: AuthUser) {
    const a = await this.repo.findOne(requestId, attachmentId);
    if (!a) return;
    await this.repo.delete(a.id);
    await this.storage
      .deleteObject({ key: a.storageKey })
      .catch((e) =>
        this.logger.error(`ลบไฟล์ ${a.storageKey} ไม่สำเร็จ: ${String(e)}`),
      );
    await this.audit.record({
      actor: actor.username,
      action: 'attachment.delete',
      entityType: 'request',
      entityId: requestId,
      detail: { attachmentId, name: a.originalName },
    });
  }

  private async assertRequest(requestId: string) {
    if (!(await this.repo.requestExists(requestId)))
      throw new NotFoundException('ไม่พบรายการ');
  }
}

/** ชื่อไฟล์ที่แสดง: multer ส่งชื่อมาเป็น latin1 → แปลงเป็น UTF-8 (ชื่อไทย), ตัด path และอักขระควบคุม */
export function sanitizeName(raw: string) {
  let name = raw;
  try {
    const utf8 = Buffer.from(raw, 'latin1').toString('utf8');
    if (!utf8.includes('�')) name = utf8;
  } catch {
    /* ใช้ชื่อเดิม */
  }
  name = name.split(/[\\/]/).pop() ?? '';
  // eslint-disable-next-line no-control-regex
  name = name.replace(/[\u0000-\u001f\u007f"]/g, '').trim();
  return (name || 'file').slice(0, 200);
}
