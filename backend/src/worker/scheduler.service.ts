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
