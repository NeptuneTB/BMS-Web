import { Injectable } from '@nestjs/common';

/** พื้นที่ติดตั้งอุปกรณ์ (ห้อง / โซน) */
@Injectable()
export class LocationsService {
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

  /** โครงสร้าง Site > Building > Floor > Room > Location */
  async tree(siteId?: string) {
    // TODO
  }
}
