/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   งานเบื้องหลัง: สร้างรอบตรวจล่วงหน้าตามแผนบำรุงรักษา (กันสร้างซ้ำ)
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - worker/worker.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Injectable } from '@nestjs/common';

/** สร้าง Inspection Occurrences ล่วงหน้าตามแผน (idempotent) — queue: QUEUES.inspectionScheduler */
@Injectable()
export class InspectionSchedulerProcessor {
  /** รับ job */
  async process(job: unknown) {
    // TODO
  }

  /** สร้างรอบตรวจของแผนเดียว */
  async generateForPlan(planId: string, horizonDays: number) {
    // TODO
  }

  /** สร้างรอบตรวจของทุกแผนที่ active */
  async generateAll(horizonDays: number) {
    // TODO
  }

  /** เปลี่ยนรอบที่เลยกำหนดเป็น OVERDUE */
  async markOverdue() {
    // TODO
  }
}
