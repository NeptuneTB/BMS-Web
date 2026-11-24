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

  /** ทุก 15 นาที: ยืนยันอัตโนมัติงานที่ รอการยืนยัน ครบเวลาที่ตั้งไว้ตอนสร้าง Request (records.service.autoConfirmDue) */
  async autoConfirmPendingRecords() {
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
