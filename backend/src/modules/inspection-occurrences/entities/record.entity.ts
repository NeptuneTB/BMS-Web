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
  autoConfirmHours?: number | null; // ยืนยันอัตโนมัติหลังส่งงานกี่ชั่วโมง (null = Admin ต้องยืนยันเอง) — กำหนดตอนสร้าง Request
  submittedAt?: number | null; // เวลาที่ช่างส่งงาน (เข้าสถานะ Pending Confirmation)
  confirmedBy?: string | null; // ผู้ยืนยัน — 'auto' = ระบบยืนยันอัตโนมัติ
  confirmedAt?: number | null;
}
