/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   งานเบื้องหลัง: จัดการไฟล์ที่อัปโหลด (เช่น ทำรูปย่อ)
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - worker/worker.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Injectable } from '@nestjs/common';

/** ประมวลผลไฟล์: ย่อรูป / thumbnail / malware scan / ลบไฟล์กำพร้า — queue: QUEUES.fileProcessing */
@Injectable()
export class FileProcessingProcessor {
  /** รับ job */
  async process(job: unknown) {
    // TODO
  }

  /** สร้าง thumbnail */
  async makeThumbnail(attachmentId: string) {
    // TODO
  }

  /** สแกนไฟล์ตามนโยบาย */
  async scanMalware(attachmentId: string) {
    // TODO
  }

  /** ลบไฟล์ที่ไม่มี metadata */
  async cleanupOrphans() {
    // TODO
  }
}
