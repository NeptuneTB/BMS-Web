/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตัวติดต่อฐานข้อมูลของ "แผนบำรุงรักษา" — รวมคำสั่งอ่าน/เพิ่ม/แก้/ลบข้อมูลในตาราง ให้ service
 *   เรียกใช้โดยไม่ต้องรู้รายละเอียดของฐานข้อมูล ตอนนี้ยังเป็น TODO
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/maintenance-plans/maintenance-plans.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Injectable } from '@nestjs/common';

/** อ่าน/เขียน แผนบำรุงรักษา ผ่าน Prisma */
@Injectable()
export class MaintenancePlansRepository {
  /** ค้นรายการ + pagination */
  async findMany(query: unknown) {
    // TODO
  }

  /** ค้นจาก id */
  async findById(id: string) {
    // TODO
  }

  /** สร้าง */
  async create(data: unknown) {
    // TODO
  }

  /** แก้ไข */
  async update(id: string, data: unknown) {
    // TODO
  }

  /** ลบ (soft delete ถ้าต้องเก็บประวัติ) */
  async delete(id: string) {
    // TODO
  }
}
