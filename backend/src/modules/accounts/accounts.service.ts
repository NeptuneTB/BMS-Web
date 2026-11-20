import { Injectable } from '@nestjs/common';

/** จัดการบัญชีผู้ใช้ทั้งหมด */
@Injectable()
export class AccountsService {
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
  async changePassword(accountId: string, oldPassword: string, newPassword: string) {
    // TODO
  }

  /** แก้ไขโปรไฟล์ตัวเอง (Edit profile) */
  async updateProfile(accountId: string, dto: unknown) {
    // TODO
  }

  /** อัปโหลดรูปโปรไฟล์ */
  async updateAvatar(accountId: string, file: unknown) {
    // TODO
  }

  /** กันไม่ให้ Admin ระดับ 1 ที่ใช้งานอยู่เหลือ 0 คน */
  assertLevel1AdminRemains(targetId: string, patch: unknown) {
    // TODO
  }

  /** ตรวจสิทธิ์จัดการบัญชี (Admin L2 จัดการ Admin ไม่ได้) */
  assertCanManage(actorId: string, targetRole: string) {
    // TODO
  }
}
