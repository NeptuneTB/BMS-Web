import { Injectable } from '@nestjs/common';

/** กฎแจ้งเตือน (ปรับได้จาก Settings ไม่ hardcode) */
@Injectable()
export class NotificationRulesService {
  /** อ่านกฎ: 7 / 3 / 1 วันก่อน, วันครบกำหนด, เกินกำหนด */
  async getRules() {
    // TODO
  }

  /** คำนวณว่าต้องแจ้งเมื่อไร ใครบ้าง */
  async planNotifications(occurrenceId: string) {
    // TODO
  }

  /** กันส่งซ้ำ */
  buildIdempotencyKey(occurrenceId: string, ruleKey: string, channel: string) {
    // TODO
  }
}
