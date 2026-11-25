import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service.ts';
import { AuditLogsService } from '../audit-logs/audit-logs.service.ts';

/**
 * ยืนยันอัตโนมัติ: งาน "รอการยืนยัน" ที่ตั้งเวลายืนยันอัตโนมัติไว้ และส่งงานมาครบเวลาแล้ว -> "เสร็จสิ้น" (confirmedBy = 'auto')
 * - Worker เรียกทุก 5 นาที (worker/scheduler.service.ts)
 * - API เรียกก่อนอ่านรายการด้วย (เว้นอย่างน้อย 30 วินาที) — สถานะบนหน้าเว็บตรงเวลาแม้ Worker หยุดอยู่
 * เวลายืนยัน (confirmed_at) = เวลาส่งงาน + ชั่วโมงที่ตั้งไว้ (ไม่ใช่เวลาที่ระบบมาตรวจเจอ)
 */
@Injectable()
export class AutoConfirmService {
  private readonly logger = new Logger('AutoConfirm');
  private lastRun = 0;

  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditLogsService,
  ) {}

  /** ยืนยันงานที่ครบเวลา — คืนจำนวนที่ยืนยัน */
  async confirmDue(): Promise<number> {
    this.lastRun = Date.now();
    // ยืนยัน + เขียน outbox (สร้างรอบถัดไป) ในคำสั่งเดียว = transaction เดียว
    const rows = await this.prisma.$queryRaw<{ id: string }[]>`
      WITH done AS (
        UPDATE maintenance_requests
           SET status = 'COMPLETED',
               confirmed_by = 'auto',
               confirmed_at = submitted_at + make_interval(hours => auto_confirm_hours),
               updated_at = now()
         WHERE status = 'PENDING_CONFIRMATION'
           AND auto_confirm_hours IS NOT NULL
           AND auto_confirm_hours > 0
           AND submitted_at IS NOT NULL
           AND submitted_at + make_interval(hours => auto_confirm_hours) <= now()
        RETURNING id
      ), events AS (
        INSERT INTO outbox_events (type, payload)
        SELECT 'request.round-closed', jsonb_build_object('requestId', id) FROM done
      )
      SELECT id::text AS id FROM done`;
    for (const r of rows)
      await this.audit.record({
        actor: null,
        action: 'request.auto-confirm',
        entityType: 'request',
        entityId: r.id,
      });
    if (rows.length) this.logger.log(`ยืนยันอัตโนมัติ ${rows.length} รายการ`);
    return rows.length;
  }

  /** เรียกก่อนอ่านข้อมูล — ทำจริงไม่บ่อยกว่าทุก 30 วินาที และไม่ทำให้การอ่านล้มถ้าพลาด */
  async sweep() {
    if (Date.now() - this.lastRun < 30_000) return;
    try {
      await this.confirmDue();
    } catch (e) {
      this.logger.error(`ยืนยันอัตโนมัติไม่สำเร็จ: ${String(e)}`);
    }
  }
}
