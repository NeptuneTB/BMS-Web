import { Injectable } from '@nestjs/common';

/** แม่แบบ Checklist การตรวจ */
@Injectable()
export class InspectionTemplatesService {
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

  /** เพิ่มหัวข้อ */
  async addItem(templateId: string, dto: unknown) {
    // TODO
  }

  /** แก้หัวข้อ */
  async updateItem(itemId: string, dto: unknown) {
    // TODO
  }

  /** ลบหัวข้อ */
  async removeItem(itemId: string) {
    // TODO
  }

  /** เรียงลำดับหัวข้อ */
  async reorderItems(templateId: string, itemIds: string[]) {
    // TODO
  }

  /** ออกเวอร์ชันใหม่ (ผลตรวจเก่าอ้างเวอร์ชันเดิม) */
  async publishVersion(templateId: string) {
    // TODO
  }
}
