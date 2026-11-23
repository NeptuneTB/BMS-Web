/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   นาฬิกาปลุกของ Worker: สั่งงานตามเวลา เช่น ทุกวันสร้างรอบตรวจล่วงหน้าและเช็กงานเลยกำหนด
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - worker/worker.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Injectable } from '@nestjs/common';

/** ตั้งเวลางานประจำ (cron) — เวลาอ้างอิงจาก server ไม่ใช่ browser */
@Injectable()
export class SchedulerService {
  /** ลงทะเบียนงานประจำทั้งหมด */
  registerJobs() {
    // TODO
  }

  /** สร้างรอบตรวจล่วงหน้าทุกวัน */
  async dailyGenerateOccurrences() {
    // TODO
  }

  /** ตรวจงานใกล้ครบกำหนด / เกินกำหนด */
  async hourlyCheckDue() {
    // TODO
  }

  /** งานทำความสะอาดรายคืน */
  async nightlyCleanup() {
    // TODO
  }
}
