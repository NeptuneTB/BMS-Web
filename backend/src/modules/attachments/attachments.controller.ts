import { ApiTags } from '@nestjs/swagger';
import {
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Post,
  Query,
  StreamableFile,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiFileUpload } from '../../common/decorators/api-file.decorator.ts';
import type { AuthUser } from '../../common/auth/auth-user.ts';
import { CurrentUser } from '../../common/decorators/current-user.decorator.ts';
import { RequirePermissions } from '../../common/decorators/permissions.decorator.ts';
import { appConfig } from '../../config/app.config.ts';
import type { AttachmentOwner } from './attachments.repository.ts';
import {
  AttachmentsService,
  type UploadedFileLike,
} from './attachments.service.ts';

const uploadInterceptor = () =>
  UseInterceptors(
    FileInterceptor('file', {
      limits: { fileSize: appConfig.maxUploadMb * 1024 * 1024, files: 1 },
    }),
  );

/** ส่งไฟล์เป็น stream — รูป / PDF เปิดในเบราว์เซอร์ได้ ที่เหลือดาวน์โหลด */
async function streamOf(
  service: AttachmentsService,
  owner: AttachmentOwner,
  attachmentId: string,
) {
  const { meta, stream } = await service.open(owner, attachmentId);
  const inline =
    meta.mimeType.startsWith('image/') || meta.mimeType === 'application/pdf';
  return new StreamableFile(stream, {
    type: meta.mimeType,
    length: meta.sizeBytes,
    disposition: `${inline ? 'inline' : 'attachment'}; filename="file"; filename*=UTF-8''${encodeURIComponent(meta.originalName)}`,
  });
}

/** ไฟล์แนบของ Request (ดูได้ทุกบทบาท — อัปโหลด/ลบ ต้องมีสิทธิ์แก้ไข) */
@ApiTags('ไฟล์แนบ')
@Controller('records/:recordId/attachments')
export class AttachmentsController {
  constructor(private readonly service: AttachmentsService) {}

  private owner = (id: string): AttachmentOwner => ({ type: 'request', id });

  /** รายการไฟล์แนบ (?kind=image|file) */
  @Get()
  list(
    @Param('recordId', ParseUUIDPipe) recordId: string,
    @Query('kind') kind?: string,
  ) {
    return this.service.list(this.owner(recordId), kind);
  }

  /** อัปโหลด (multipart field "file", kind = image | file) */
  @Post(':kind')
  @RequirePermissions('records.edit')
  @uploadInterceptor()
  @ApiFileUpload('image: jpg / png / webp, file: ตาม UPLOAD_FILE_EXTENSIONS — ตรวจเนื้อไฟล์ด้วย')
  upload(
    @Param('recordId', ParseUUIDPipe) recordId: string,
    @Param('kind') kind: string,
    @UploadedFile() file: UploadedFileLike | undefined,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.upload(this.owner(recordId), kind, file, user);
  }

  /** View / Open / Download */
  @Get(':attachmentId')
  download(
    @Param('recordId', ParseUUIDPipe) recordId: string,
    @Param('attachmentId', ParseUUIDPipe) attachmentId: string,
  ) {
    return streamOf(this.service, this.owner(recordId), attachmentId);
  }

  /** ลบไฟล์แนบ */
  @Delete(':attachmentId')
  @RequirePermissions('records.edit')
  @HttpCode(204)
  remove(
    @Param('recordId', ParseUUIDPipe) recordId: string,
    @Param('attachmentId', ParseUUIDPipe) attachmentId: string,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.remove(this.owner(recordId), attachmentId, user);
  }
}

/** ไฟล์แนบของ Work Order (ดูได้ทุกบทบาท — แนบ/ลบ: ผู้รับมอบหมาย ผู้เปิดงาน หรือผู้มีสิทธิ์จัดการ) */
@ApiTags('ไฟล์แนบ')
@Controller('work-orders/:workOrderId/attachments')
export class WorkOrderAttachmentsController {
  constructor(private readonly service: AttachmentsService) {}

  private owner = (id: string): AttachmentOwner => ({
    type: 'work-order',
    id,
  });

  @Get()
  list(
    @Param('workOrderId', ParseUUIDPipe) id: string,
    @Query('kind') kind?: string,
  ) {
    return this.service.list(this.owner(id), kind);
  }

  @Post(':kind')
  @RequirePermissions('workOrders.work', 'workOrders.manage')
  @uploadInterceptor()
  @ApiFileUpload('image: jpg / png / webp, file: ตาม UPLOAD_FILE_EXTENSIONS — ตรวจเนื้อไฟล์ด้วย')
  upload(
    @Param('workOrderId', ParseUUIDPipe) id: string,
    @Param('kind') kind: string,
    @UploadedFile() file: UploadedFileLike | undefined,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.upload(this.owner(id), kind, file, user);
  }

  @Get(':attachmentId')
  download(
    @Param('workOrderId', ParseUUIDPipe) id: string,
    @Param('attachmentId', ParseUUIDPipe) attachmentId: string,
  ) {
    return streamOf(this.service, this.owner(id), attachmentId);
  }

  @Delete(':attachmentId')
  @RequirePermissions('workOrders.work', 'workOrders.manage')
  @HttpCode(204)
  remove(
    @Param('workOrderId', ParseUUIDPipe) id: string,
    @Param('attachmentId', ParseUUIDPipe) attachmentId: string,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.remove(this.owner(id), attachmentId, user);
  }
}
