import { Injectable } from '@nestjs/common';

/** แผนบำรุงรักษาเชิงป้องกัน (Plan แยกจาก Occurrence) */
@Injectable()
export class MaintenancePlansService {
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

  /** เปิดใช้แผน */
  async activate(id: string, actorId: string) {
    // TODO
  }

  /** ระงับแผน */
  async suspend(id: string, actorId: string) {
    // TODO
  }

  /** คำนวณรอบตรวจล่วงหน้า (ไม่บันทึก) */
  async previewOccurrences(id: string, until: Date) {
    // TODO
  }

  /** คำนวณวันถัดไปตาม recurrence + basis */
  computeNextDate(plan: unknown, from: Date) {
    // TODO
  }
}
