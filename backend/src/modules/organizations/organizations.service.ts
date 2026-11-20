import { Injectable } from '@nestjs/common';

/** องค์กร / Site */
@Injectable()
export class OrganizationsService {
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

  /** รายการ Site ขององค์กร */
  async listSites(organizationId: string) {
    // TODO
  }

  /** เพิ่ม Site */
  async createSite(organizationId: string, dto: unknown) {
    // TODO
  }
}
