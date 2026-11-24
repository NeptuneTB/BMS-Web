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
