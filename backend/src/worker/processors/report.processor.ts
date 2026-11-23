/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   งานเบื้องหลัง: สร้างไฟล์รายงานที่ใช้เวลานาน
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - worker/worker.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Injectable } from '@nestjs/common';

/** สร้างไฟล์รายงาน PDF / Excel — queue: QUEUES.reports */
@Injectable()
export class ReportProcessor {
  /** รับ job */
  async process(job: unknown) {
    // TODO
  }

  /** สร้าง PDF */
  async renderPdf(reportType: string, query: unknown) {
    // TODO
  }

  /** สร้าง Excel */
  async renderExcel(reportType: string, query: unknown) {
    // TODO
  }
}
