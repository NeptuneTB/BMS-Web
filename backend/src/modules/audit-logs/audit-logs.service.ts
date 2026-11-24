import { Injectable } from '@nestjs/common';

/** Audit Log (อ่านอย่างเดียวจาก API) */
@Injectable()
export class AuditLogsService {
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

  /** บันทึก audit (ไม่เก็บ password / token) */
  async record(entry: unknown) {
    // TODO
  }
}
