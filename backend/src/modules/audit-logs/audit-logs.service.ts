/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตัวทำงานหลักของ "บันทึกการใช้งาน (ใครทำอะไรเมื่อไร)" — เก็บกฎและขั้นตอนทางธุรกิจ (เช่น
 *   ตรวจเงื่อนไขก่อนบันทึก) แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ยังเป็น TODO
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/audit-logs/audit-logs.controller.ts
 *   - modules/audit-logs/audit-logs.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Injectable } from '@nestjs/common';

/** Audit Log (อ่านอย่างเดียวจาก API) */
@Injectable()
export class AuditLogsService {
  /** รายการ */
  async findAll(query: unknown) {
    // TODO
  }

  /** รายละเอียด */
  async findOne(id: string) {
    // TODO
  }

  /** สร้าง */
  async create(dto: unknown, actorId: string) {
    // TODO
  }

  /** แก้ไข */
  async update(id: string, dto: unknown, actorId: string) {
    // TODO
  }

  /** ลบ */
  async remove(id: string, actorId: string) {
    // TODO
  }

  /** บันทึก audit (ไม่เก็บ password / token) */
  async record(entry: unknown) {
    // TODO
  }
}
