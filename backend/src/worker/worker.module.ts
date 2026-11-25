import { Module } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module.ts';
import { AuditLogsModule } from '../modules/audit-logs/audit-logs.module.ts';
import { AutoConfirmService } from '../modules/inspection-occurrences/auto-confirm.service.ts';
import { SchedulerService } from './scheduler.service.ts';

/**
 * Worker process: ไม่มี HTTP controller ใช้ฐานข้อมูลร่วมกับ API
 * ตอนนี้ทำงานเดียว: ยืนยันอัตโนมัติ (scheduler.service.ts)
 * processors อื่น (สร้างรอบตรวจ / แจ้งเตือน / รายงาน / ไฟล์ / outbox) เป็นโครงไว้ — ยังไม่ยืนยันรายละเอียด จึงยังไม่ลงทะเบียน
 */
@Module({
  imports: [DatabaseModule, AuditLogsModule],
  providers: [AutoConfirmService, SchedulerService],
})
export class WorkerModule {}
