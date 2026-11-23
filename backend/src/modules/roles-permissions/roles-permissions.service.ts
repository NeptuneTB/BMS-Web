/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตัวทำงานหลักของ "บทบาทและสิทธิ์" — เก็บกฎและขั้นตอนทางธุรกิจ (เช่น ตรวจเงื่อนไขก่อนบันทึก) แล้วเรียก
 *   repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ยังเป็น TODO
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/roles-permissions/roles-permissions.controller.ts
 *   - modules/roles-permissions/roles-permissions.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Injectable } from '@nestjs/common';

/** Role / Permission / Data Scope (RBAC) */
@Injectable()
export class RolesPermissionsService {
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

  /** permission ทั้งหมด */
  async listPermissions() {
    // TODO
  }

  /** กำหนด permission ให้ role */
  async setRolePermissions(roleId: string, permissions: string[]) {
    // TODO
  }

  /** ผูก role + data scope ให้ผู้ใช้ */
  async assignUserRole(userId: string, roleId: string, scope: unknown) {
    // TODO
  }

  /** permission รวมของผู้ใช้ */
  async getEffectivePermissions(userId: string) {
    // TODO
  }
}
