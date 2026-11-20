import { Injectable } from '@nestjs/common';

/** อ่าน/เขียน ข้อมูลอ้างอิงอุปกรณ์ ผ่าน Prisma */
@Injectable()
export class EquipmentCatalogRepository {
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
