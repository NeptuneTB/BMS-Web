import { Injectable } from '@nestjs/common';

/** อ่าน outbox_events ที่ยังไม่ส่ง -> ส่งเข้า BullMQ -> mark dispatched */
@Injectable()
export class OutboxDispatcherService {
  /** รอบการทำงาน 1 ครั้ง (เรียกตามช่วงเวลา) */
  async tick() {
    // TODO
  }

  /** ส่ง event เข้าคิวที่ตรงชนิด */
  async dispatch(event: unknown) {
    // TODO
  }
}
