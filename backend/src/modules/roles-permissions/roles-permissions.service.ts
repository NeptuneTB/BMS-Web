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
