/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   กฎการแจ้งเตือน: แจ้งล่วงหน้ากี่วัน แจ้งใครบ้าง
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/notifications/notifications.module.ts
 * ── จบคู่มือไฟล์ ──
 */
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
