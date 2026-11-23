import { Injectable } from '@nestjs/common';

/** ส่งแจ้งเตือนตามช่องทาง + บันทึก notification_logs */
@Injectable()
export class NotificationDeliveryService {
  /** ส่งตามช่องทาง (กระดิ่งบนเว็บเท่านั้น) */
  async deliver(notificationId: string) {
    // TODO
  }

  /** บันทึก delivery attempt */
  async logAttempt(notificationId: string, channel: string, ok: boolean, error?: string) {
    // TODO
  }

  /** อ่านแล้ว */
  async markRead(notificationId: string, userId: string) {
    // TODO
  }

  /** อ่านทั้งหมด */
  async markAllRead(userId: string) {
    // TODO
  }
}
