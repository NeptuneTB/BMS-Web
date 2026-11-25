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
import type { AuthUser } from '../../common/auth/auth-user.ts';
import { CurrentUser } from '../../common/decorators/current-user.decorator.ts';
import { Roles } from '../../common/decorators/roles.decorator.ts';
import { Perm } from '../../common/permissions/permissions.ts';
import { appConfig } from '../../config/app.config.ts';
import {
  AttachmentsService,
  type UploadedFileLike,
} from './attachments.service.ts';

/** ไฟล์แนบของรายการ (ดูได้ทุกบทบาท — อัปโหลด/ลบ ต้องมีสิทธิ์แก้ไข) */
@Controller('records/:recordId/attachments')
export class AttachmentsController {
  constructor(private readonly service: AttachmentsService) {}

  /** รายการไฟล์แนบ (?kind=image|file) */
  @Get()
  list(
    @Param('recordId', ParseUUIDPipe) recordId: string,
    @Query('kind') kind?: string,
  ) {
    return this.service.list(recordId, kind);
  }

  /** อัปโหลด (multipart field "file", kind = image | file) */
  @Post(':kind')
  @Roles(...Perm.canEdit)
  @UseInterceptors(
    FileInterceptor('file', {
      limits: { fileSize: appConfig.maxUploadMb * 1024 * 1024, files: 1 },
    }),
  )
  upload(
    @Param('recordId', ParseUUIDPipe) recordId: string,
    @Param('kind') kind: string,
    @UploadedFile() file: UploadedFileLike | undefined,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.upload(recordId, kind, file, user);
  }

  /** View / Open / Download */
  @Get(':attachmentId')
  async download(
    @Param('recordId', ParseUUIDPipe) recordId: string,
    @Param('attachmentId', ParseUUIDPipe) attachmentId: string,
  ) {
    const { meta, stream } = await this.service.open(recordId, attachmentId);
    const inline =
      meta.mimeType.startsWith('image/') || meta.mimeType === 'application/pdf';
    return new StreamableFile(stream, {
      type: meta.mimeType,
      length: meta.sizeBytes,
      disposition: `${inline ? 'inline' : 'attachment'}; filename="file"; filename*=UTF-8''${encodeURIComponent(meta.originalName)}`,
    });
  }

  /** ลบไฟล์แนบ */
  @Delete(':attachmentId')
  @Roles(...Perm.canEdit)
  @HttpCode(204)
  remove(
    @Param('recordId', ParseUUIDPipe) recordId: string,
    @Param('attachmentId', ParseUUIDPipe) attachmentId: string,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.remove(recordId, attachmentId, user);
  }
}
