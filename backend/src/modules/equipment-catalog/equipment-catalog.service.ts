import { Injectable } from '@nestjs/common';

/** Category / Type / Manufacturer / Model ของอุปกรณ์ */
@Injectable()
export class EquipmentCatalogService {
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

  /** รายการตามชนิด */
  async listByKind(kind: string) {
    // TODO
  }
}
