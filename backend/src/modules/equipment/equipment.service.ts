/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตัวทำงานหลักของ "อุปกรณ์" — เก็บกฎและขั้นตอนทางธุรกิจ (เช่น ตรวจเงื่อนไขก่อนบันทึก) แล้วเรียก
 *   repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ยังเป็น TODO
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/equipment/equipment.controller.ts
 *   - modules/equipment/equipment.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Injectable } from '@nestjs/common';

/** ข้อมูลอุปกรณ์ + ฟอร์มตรวจสอบ */
@Injectable()
export class EquipmentService {
  /** รายการอุปกรณ์ (กรองตามหมวดได้) */
  async findAll(cat?: string) {
    // TODO
  }

  /** ข้อมูลอุปกรณ์ 1 ตัว (รวมค่าที่แก้ไขแล้ว) */
  async findById(id: string) {
    // TODO
  }

  /** แก้ไข Model / S/N / Location */
  async update(id: string, dto: unknown) {
    // TODO
  }

  /** รายการหมวดอุปกรณ์ */
  getCategories() {
    // TODO
  }

  /** โครงฟอร์มตรวจสอบตามชนิด (trafo / mdb / hv) */
  getInspectionForm(formType: string) {
    // TODO
  }

  /** ตัวเลือก Service ของอุปกรณ์ (SERVICE_BY_DEVICE) */
  getServiceOptions(equipmentId: string) {
    // TODO
  }
}
