/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตัวทำงานหลักของ "บัญชีผู้ใช้" — เก็บกฎและขั้นตอนทางธุรกิจ (เช่น ตรวจเงื่อนไขก่อนบันทึก) แล้วเรียก
 *   repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ยังเป็น TODO
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/users/profile.controller.ts
 *   - modules/users/users.controller.ts
 *   - modules/users/users.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Injectable } from '@nestjs/common';

/** จัดการบัญชีผู้ใช้ทั้งหมด */
@Injectable()
export class UsersService {
  /** รายการบัญชี (กรองตามบทบาทได้) */
  async findAll(role?: string) {
    // TODO
  }

  /** ค้นบัญชีจาก id */
  async findById(id: string) {
    // TODO
  }

  /** ค้นบัญชีจาก username (ไม่สนตัวพิมพ์เล็ก/ใหญ่) */
  async findByUsername(username: string) {
    // TODO
  }

  /** เพิ่มบัญชี (ตรวจ username ซ้ำ / รูปแบบ / รหัสผ่าน >= 6 ตัว) */
  async create(dto: unknown) {
    // TODO
  }

  /** แก้ไขบัญชี */
  async update(id: string, dto: unknown) {
    // TODO
  }

  /** ลบบัญชี (ห้ามลบตัวเอง) */
  async remove(id: string, actorId: string) {
    // TODO
  }

  /** ระงับ / เปิดใช้งานบัญชี (ห้ามระงับตัวเอง) */
  async setActive(id: string, active: boolean, actorId: string) {
    // TODO
  }

  /** Admin รีเซ็ตรหัสผ่าน */
  async resetPassword(id: string, newPassword: string) {
    // TODO
  }

  /** ผู้ใช้เปลี่ยนรหัสผ่านตัวเอง */
  async changePassword(userId: string, oldPassword: string, newPassword: string) {
    // TODO
  }

  /** แก้ไขโปรไฟล์ตัวเอง (Edit profile) */
  async updateProfile(userId: string, dto: unknown) {
    // TODO
  }

  /** อัปโหลดรูปโปรไฟล์ */
  async updateAvatar(userId: string, file: unknown) {
    // TODO
  }

  /** กันไม่ให้ Super Admin ที่ใช้งานอยู่เหลือ 0 คน */
  assertSuperAdminRemains(targetId: string, patch: unknown) {
    // TODO
  }

  /** ตรวจสิทธิ์จัดการบัญชี (Admin จัดการ Admin/Super Admin ไม่ได้) */
  assertCanManage(actorId: string, targetRole: string) {
    // TODO
  }
}
