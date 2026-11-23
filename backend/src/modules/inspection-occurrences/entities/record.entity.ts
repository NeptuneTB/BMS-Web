/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   รูปร่างข้อมูลของ "รอบตรวจ / Request / ปฏิทิน" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง
 *   ใช้ร่วมกันในโมดูล
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - common/enums/record-status.enum.ts
 *   - modules/attachments/entities/attachment.entity.ts
 * ── จบคู่มือไฟล์ ──
 */
import type { RecordStatus } from '../../../common/enums/record-status.enum.ts';
import type { Attachment } from '../../attachments/entities/attachment.entity.ts';

/** ผู้ลงนาม (Service Person / Customer) */
export interface SignatureBlock {
  company: string;
  name: string;
  signature: string; // data URL ของลายเซ็น
  date: string; // YYYY-MM-DD
}

/** รายการ Request / งานตรวจสอบ 1 รายการ */
export interface MaintenanceRecord {
  id: string; // เช่น R0001
  deviceId: string;
  date: string; // YYYY-MM-DD
  status: RecordStatus;
  service: string;
  description: string;
  location: string;
  servicePerson: SignatureBlock;
  customer: SignatureBlock;
  inspection: Record<string, unknown>; // ผลตรวจของฟอร์มไฟฟ้า (key = InspectionField.k)
  images: Attachment[];
  files: Attachment[];
  createdBy: string; // username ผู้แจ้ง
  createdAt: number;
}
