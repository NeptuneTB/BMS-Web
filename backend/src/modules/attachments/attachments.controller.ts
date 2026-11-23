import { Controller, Delete, Get, Param, Post, Query } from '@nestjs/common';
import { AttachmentsService } from './attachments.service.ts';

/** ไฟล์แนบของรายการ */
@Controller('records/:recordId/attachments')
export class AttachmentsController {
  constructor(private readonly service: AttachmentsService) {}

  /** รายการไฟล์แนบ */
  @Get()
  list(@Param('recordId') recordId: string, @Query('kind') kind?: string) {
    // TODO
  }

  /** อัปโหลด (kind = image | file) */
  @Post(':kind')
  upload(@Param('recordId') recordId: string, @Param('kind') kind: string) {
    // TODO
  }

  /** Download all เป็น .zip */
  @Get('zip/:kind')
  zipAll(@Param('recordId') recordId: string, @Param('kind') kind: string) {
    // TODO
  }

  /** View / Open / Download */
  @Get(':attachmentId')
  download(@Param('attachmentId') attachmentId: string) {
    // TODO
  }

  /** ลบไฟล์แนบ */
  @Delete(':attachmentId')
  remove(@Param('recordId') recordId: string, @Param('attachmentId') attachmentId: string) {
    // TODO
  }
}
