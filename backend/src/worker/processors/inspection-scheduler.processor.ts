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
