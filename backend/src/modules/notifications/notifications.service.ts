import { Injectable } from '@nestjs/common';

/** กระดิ่งแจ้งเตือน */
@Injectable()
export class NotificationsService {
  /** งานภายใน 30 วัน หรือเลยกำหนดแต่ยังไม่เสร็จ ตามขอบเขตที่เลือก */
  async list(filter: { deviceId?: string; cat?: string }) {
    // TODO
  }
}
