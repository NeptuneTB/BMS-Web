import { Injectable } from '@nestjs/common';

/** Outbox Pattern: เขียน event ใน transaction เดียวกับข้อมูลธุรกิจ */
@Injectable()
export class OutboxService {
  /** เขียน outbox_events ใน transaction เดียวกัน */
  async enqueue(tx: unknown, type: string, payload: unknown, idempotencyKey: string) {
    // TODO
  }

  /** ดึง event ที่ยังไม่ส่ง (lock กันซ้ำ) */
  async fetchPending(limit: number) {
    // TODO
  }

  /** ทำเครื่องหมายว่าส่งเข้าคิวแล้ว */
  async markDispatched(eventId: string) {
    // TODO
  }

  /** บันทึกความล้มเหลว + เพิ่ม retry count */
  async markFailed(eventId: string, error: string) {
    // TODO
  }
}
