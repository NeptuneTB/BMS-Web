import {
  BadRequestException,
  ForbiddenException,
  Inject,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { can, type AuthUser } from '../../common/auth/auth-user.ts';
import {
  extOf,
  IMAGE_EXTENSIONS,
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
import {
  AttachmentsRepository,
  type AttachmentOwner,
} from './attachments.repository.ts';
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

/** ไฟล์แนบของ Request / Work Order: metadata ใน PostgreSQL, ตัวไฟล์บน NAS (ADR-0004) */
@Injectable()
export class AttachmentsService {
  private readonly logger = new Logger('Attachments');

  constructor(
    private readonly repo: AttachmentsRepository,
    private readonly audit: AuditLogsService,
    @Inject(FILE_STORAGE) private readonly storage: FileStorageService,
  ) {}

  async list(owner: AttachmentOwner, kind?: string) {
    await this.assertOwner(owner);
    return (await this.repo.findByOwner(owner, parseKind(kind))).map(toDto);
  }

  /** อัปโหลด: ตรวจนามสกุล (allowlist) + magic bytes + ขนาด → เขียนลง NAS → บันทึก metadata */
  async upload(
    owner: AttachmentOwner,
    kindParam: string,
    file: UploadedFileLike | undefined,
    actor: AuthUser,
  ) {
    const kind = parseKind(kindParam);
    if (!kind) throw new BadRequestException('ต้องระบุชนิดไฟล์แนบ');
    if (!file?.buffer?.length) throw new BadRequestException('ไม่พบไฟล์');
    await this.assertCanWrite(owner, actor);
    if (file.size > appConfig.maxUploadMb * 1024 * 1024)
      throw new BadRequestException(`ไฟล์ต้องไม่เกิน ${appConfig.maxUploadMb} MB`);
    const name = sanitizeName(file.originalname);
    const ext = extOf(name);
    // รูป: เฉพาะชนิดที่แสดงในแกลเลอรีได้ / ไฟล์: ตาม UPLOAD_FILE_EXTENSIONS ใน .env
    const allowed =
      kind === 'IMAGE' ? IMAGE_EXTENSIONS : appConfig.uploadFileExtensions;
    const mime = mimeForName(name);
    if (!mime || !allowed.includes(ext))
      throw new BadRequestException(
        `${kind === 'IMAGE' ? 'รูปภาพ' : 'ไฟล์'}ต้องเป็นนามสกุล ${allowed.map((e) => '.' + e).join(' ')}`,
      );
    if (!matchesFileSignature(file.buffer, mime))
      throw new BadRequestException('เนื้อไฟล์ไม่ตรงกับนามสกุลไฟล์');

    const key = buildStorageKey(
      owner.type === 'request' ? 'requests' : 'work-orders',
      owner.id,
      ext,
    );
    const stored = await this.storage.putObject({
      key,
      body: file.buffer,
      contentType: mime,
    });
    try {
      const a = await this.repo.create({
        ...(owner.type === 'request'
          ? { requestId: owner.id }
          : { workOrderId: owner.id }),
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
        entityType: owner.type,
        entityId: owner.id,
        detail: { attachmentId: a.id, name, size: stored.size },
      });
      return toDto(a);
    } catch (e) {
      await this.storage.deleteObject({ key }).catch(() => undefined); // บันทึก metadata ไม่สำเร็จ → ลบไฟล์ทิ้ง ไม่ให้ค้างบน NAS
      throw e;
    }
  }

  /** เปิดไฟล์เป็น stream */
  async open(owner: AttachmentOwner, attachmentId: string) {
    const a = await this.repo.findOne(owner, attachmentId);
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

  async remove(owner: AttachmentOwner, attachmentId: string, actor: AuthUser) {
    await this.assertCanWrite(owner, actor);
    const a = await this.repo.findOne(owner, attachmentId);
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
      entityType: owner.type,
      entityId: owner.id,
      detail: { attachmentId, name: a.originalName },
    });
  }

  private async assertOwner(owner: AttachmentOwner) {
    const o = await this.repo.findOwner(owner);
    if (!o)
      throw new NotFoundException(
        owner.type === 'request' ? 'ไม่พบรายการ' : 'ไม่พบ Work Order',
      );
    return o;
  }

  /** Work Order: แนบ / ลบไฟล์ได้เฉพาะผู้รับมอบหมาย ผู้เปิดงาน หรือผู้มีสิทธิ์จัดการ (Request ตรวจสิทธิ์ที่ controller แล้ว) */
  private async assertCanWrite(owner: AttachmentOwner, actor: AuthUser) {
    const o = await this.assertOwner(owner);
    if (
      owner.type === 'work-order' &&
      !can(actor, 'workOrders.manage') &&
      o.assignedToId !== actor.id &&
      o.createdById !== actor.id
    )
      throw new ForbiddenException(
        'แนบไฟล์ได้เฉพาะผู้รับมอบหมาย ผู้เปิดงาน หรือ Admin',
      );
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
