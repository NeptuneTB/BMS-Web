/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ประตูรับคำขอจากหน้าเว็บของ "ไฟล์แนบ (รูป/เอกสาร)" — กำหนดว่า URL ไหน (เช่น GET / POST)
 *   จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - modules/attachments/attachments.service.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/attachments/attachments.module.ts
 * ── จบคู่มือไฟล์ ──
 */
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
