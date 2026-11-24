import { Injectable } from '@nestjs/common';

/** System Settings + Reference Data + Notification Rules */
@Injectable()
export class SettingsService {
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

  /** อ่านค่าตั้ง */
  async get(key: string) {
    // TODO
  }

  /** เขียนค่าตั้ง */
  async set(key: string, value: unknown, actorId: string) {
    // TODO
  }

  /** กฎแจ้งเตือน (7/3/1 วันก่อน, วันครบ, เกินกำหนด) */
  async getNotificationRules() {
    // TODO
  }
}
