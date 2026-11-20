import { Injectable } from '@nestjs/common';

/** ส่งแจ้งเตือนก่อน/ถึง/เกินกำหนด — queue: QUEUES.notifications */
@Injectable()
export class NotificationProcessor {
  /** รับ job */
  async process(job: unknown) {
    // TODO
  }

  /** ตรวจใน DB ว่าเคยส่งแล้วหรือยัง */
  async alreadySent(idempotencyKey: string) {
    // TODO
  }
}
