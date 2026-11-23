/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตัวทำงานหลักของ "ไฟล์แนบ (รูป/เอกสาร)" — เก็บกฎและขั้นตอนทางธุรกิจ (เช่น ตรวจเงื่อนไขก่อนบันทึก)
 *   แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ยังเป็น TODO
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/attachments/attachments.controller.ts
 *   - modules/attachments/attachments.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Injectable } from '@nestjs/common';

/** อัปโหลด / ดาวน์โหลด รูปและเอกสาร (Report) */
@Injectable()
export class AttachmentsService {
  /** รายการไฟล์แนบของรายการ */
  async list(recordId: string, kind?: string) {
    // TODO
  }

  /** + Image / + File (ย่อรูปก่อนเก็บ) */
  async upload(recordId: string, kind: string, file: unknown, uploadedBy: string) {
    // TODO
  }

  /** อ่านไฟล์สำหรับ View / Open / Download */
  async getFile(attachmentId: string) {
    // TODO
  }

  /** ลบไฟล์แนบ */
  async remove(recordId: string, attachmentId: string) {
    // TODO
  }

  /** ลบไฟล์ทั้งหมดของรายการ (ตอนลบรายการ) */
  async removeAllOfRecord(recordId: string) {
    // TODO
  }

  /** Download all images / files เป็น .zip */
  async zipAll(recordId: string, kind: string) {
    // TODO
  }

  /** ย่อรูปให้ขนาดไม่เกินที่กำหนด */
  async downscaleImage(file: unknown) {
    // TODO
  }
}
