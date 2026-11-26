import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service.ts';
import type { Prisma } from '../../generated/prisma/client.ts';
import type { OutboxEventType, OutboxPayloads } from './outbox.events.ts';

/** แถวที่ Worker ดึงไปส่ง */
export interface ClaimedEvent {
  id: bigint;
  type: string;
  payload: Prisma.JsonValue;
  attempts: number;
}

/** ส่งเข้า queue ไม่สำเร็จกี่ครั้งแล้วเลิก (FAILED) */
export const MAX_DISPATCH_ATTEMPTS = 10;

/**
 * Outbox Pattern (architecture 8.4): เขียน event ใน transaction เดียวกับข้อมูลธุรกิจ
 * → ข้อมูลบันทึกสำเร็จแต่ Redis ล่ม ก็ไม่ทำให้งานต่อเนื่อง (แจ้งเตือน / รอบถัดไป) หาย
 */
@Injectable()
export class OutboxService {
  constructor(private readonly prisma: PrismaService) {}

  /** เพิ่ม event — ส่ง `tx` ของ $transaction มาเพื่อให้สำเร็จ/ล้มพร้อมข้อมูลธุรกิจ */
  add<T extends OutboxEventType>(
    tx: Prisma.TransactionClient,
    type: T,
    payload: OutboxPayloads[T],
  ) {
    return tx.outboxEvent.create({
      data: { type, payload: payload as unknown as Prisma.InputJsonValue },
    });
  }

  /**
   * จอง event ที่ถึงเวลาส่ง (FOR UPDATE SKIP LOCKED: Worker หลายตัวไม่ได้ event เดียวกัน)
   * — ตั้งสถานะ DISPATCHED ไปก่อน ถ้าส่งเข้า queue ไม่สำเร็จค่อยคืนเป็น PENDING
   */
  claim(limit = 50) {
    return this.prisma.$queryRaw<ClaimedEvent[]>`
      UPDATE outbox_events
         SET status = 'DISPATCHED', dispatched_at = now(), attempts = attempts + 1
       WHERE id IN (
         SELECT id FROM outbox_events
          WHERE status = 'PENDING' AND available_at <= now()
          ORDER BY id
          LIMIT ${limit}
          FOR UPDATE SKIP LOCKED)
      RETURNING id, type, payload, attempts`;
  }

  /** ส่งเข้า queue ไม่สำเร็จ → ลองใหม่ภายหลัง (เว้นนานขึ้นเรื่อย ๆ) หรือ FAILED เมื่อครบจำนวนครั้ง */
  async markDispatchFailed(e: ClaimedEvent, error: string) {
    const failed = e.attempts >= MAX_DISPATCH_ATTEMPTS;
    const delayMs = Math.min(2 ** e.attempts * 1000, 10 * 60_000);
    await this.prisma.outboxEvent.update({
      where: { id: e.id },
      data: {
        status: failed ? 'FAILED' : 'PENDING',
        lastError: error.slice(0, 2000),
        availableAt: new Date(Date.now() + delayMs),
        dispatchedAt: null,
      },
    });
  }

  /** processor ทำงานไม่สำเร็จจนหมดจำนวนครั้งที่ BullMQ ลองใหม่ */
  async markProcessFailed(id: bigint, error: string) {
    await this.prisma.outboxEvent.update({
      where: { id },
      data: { status: 'FAILED', lastError: error.slice(0, 2000) },
    });
  }

  /** สรุปจำนวนตามสถานะ (ดูสุขภาพระบบ) */
  async stats() {
    const rows = await this.prisma.outboxEvent.groupBy({
      by: ['status'],
      _count: { _all: true },
    });
    return Object.fromEntries(rows.map((r) => [r.status, r._count._all]));
  }
}
