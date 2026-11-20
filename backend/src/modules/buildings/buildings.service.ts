import { Injectable } from '@nestjs/common';

/** อาคาร / ชั้น / ห้อง */
@Injectable()
export class BuildingsService {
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

  /** ชั้นในอาคาร */
  async listFloors(buildingId: string) {
    // TODO
  }

  /** เพิ่มชั้น */
  async createFloor(buildingId: string, dto: unknown) {
    // TODO
  }

  /** ห้องในชั้น */
  async listRooms(floorId: string) {
    // TODO
  }

  /** เพิ่มห้อง */
  async createRoom(floorId: string, dto: unknown) {
    // TODO
  }
}
