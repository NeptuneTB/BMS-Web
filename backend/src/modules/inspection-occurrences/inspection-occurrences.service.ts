import { Injectable } from '@nestjs/common';

/** รอบตรวจที่ระบบสร้าง + มอบหมาย + บันทึกผล */
@Injectable()
export class InspectionOccurrencesService {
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

  /** มอบหมาย */
  async assign(id: string, userId: string, actorId: string) {
    // TODO
  }

  /** เริ่มตรวจ */
  async start(id: string, actorId: string) {
    // TODO
  }

  /** บันทึก checklist / pass-fail-N/A / findings */
  async saveResult(id: string, dto: unknown, actorId: string) {
    // TODO
  }

  /** ปิดรอบตรวจ */
  async complete(id: string, actorId: string) {
    // TODO
  }

  /** เลื่อนกำหนด */
  async reschedule(id: string, newDate: Date, reason: string, actorId: string) {
    // TODO
  }

  /** ข้ามรอบ */
  async skip(id: string, reason: string, actorId: string) {
    // TODO
  }

  /** ยกเลิกรอบ */
  async cancel(id: string, reason: string, actorId: string) {
    // TODO
  }

  /** สร้าง Work Order จาก finding */
  async createWorkOrderFromFinding(id: string, findingId: string, actorId: string) {
    // TODO
  }

  /** เปลี่ยนสถานะเป็น OVERDUE (เรียกจาก worker) */
  async markOverdue(now: Date) {
    // TODO
  }
}
