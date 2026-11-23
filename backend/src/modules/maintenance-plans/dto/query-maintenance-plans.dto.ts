/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   แบบฟอร์มข้อมูล (DTO) ของ "แผนบำรุงรักษา" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - common/dto/pagination.dto.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/maintenance-plans/maintenance-plans.controller.ts
 * ── จบคู่มือไฟล์ ──
 */
import { PaginationDto } from '../../../common/dto/pagination.dto.ts';

/** ตัวกรองรายการ แผนบำรุงรักษา */
export class QueryMaintenancePlansDto extends PaginationDto {
  // TODO
}
