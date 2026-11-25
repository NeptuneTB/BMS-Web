import type { RecordStatus } from '../../../common/enums/record-status.enum.ts';
import type { RecurrenceUnit } from '../../../common/enums/recurrence.enum.ts';
import type { Equipment } from '../../equipment/entities/equipment.entity.ts';

/** ผู้ลงนาม (Service Person / Customer) */
export interface SignatureBlock {
  company: string;
  name: string;
  signature: string; // data URL ของลายเซ็น ('' = ยังไม่เซ็น)
  date: string; // YYYY-MM-DD
}

/** ไฟล์แนบแบบย่อ (หน้าเว็บสร้าง URL เองจาก id) */
export interface AttachmentInfo {
  id: string;
  name: string;
  mime: string;
  size: number;
}

/** รายการ Request / งานตรวจสอบ 1 รายการ (เวลาเป็น ms ตั้งแต่ epoch) — สถานะเป็นรหัส หน้าเว็บแปลงเป็นภาษาไทย */
export interface MaintenanceRecord {
  id: string;
  deviceId: string;
  date: string; // YYYY-MM-DD
  status: RecordStatus;
  service: string;
  description: string;
  location: string;
  servicePerson: SignatureBlock;
  customer: SignatureBlock;
  inspection: Record<string, unknown>; // ผลตรวจของฟอร์มไฟฟ้า (key = InspectionField.k)
  images: AttachmentInfo[];
  files: AttachmentInfo[];
  createdBy: string; // username ผู้แจ้ง
  createdAt: number;
  autoConfirmHours: number | null; // null = Admin ต้องยืนยันเอง
  submittedAt: number | null; // เวลาที่ช่างส่งงาน (เข้าสถานะ รอการยืนยัน)
  confirmedBy: string | null; // ผู้ยืนยัน — 'auto' = ระบบยืนยันอัตโนมัติ
  confirmedAt: number | null;
  /** รอบตรวจ (null = ไม่มีรอบ) — รอบถัดไปสร้างเมื่อรายการนี้ เสร็จสิ้น / ข้ามรอบ */
  recurrence: { unit: RecurrenceUnit; interval: number } | null;
  /** รอบที่เท่าไรในชุด (0 = รอบแรก) */
  seriesSeq: number | null;
  /** วันที่ตามรอบก่อนเลื่อน (YYYY-MM-DD) */
  plannedDate: string | null;
  /** คำขอเลื่อน / ข้ามรอบ ที่รออนุมัติ */
  pendingChange: ScheduleChangeInfo | null;
  /** Work Order ที่เปิดจากรายการนี้ */
  workOrders: { id: string; code: string; title: string; status: string }[];
}

/** รายการแบบย่อ + อุปกรณ์ (Home / My Request / ปฏิทิน) */
export interface RecordSummary {
  id: string;
  date: string;
  status: RecordStatus;
  service: string;
  location: string;
  device: Equipment;
}

/** รายการแจ้งเตือนในกระดิ่ง / งานที่กำลังจะมาถึง */
export interface NotificationItem {
  recordId: string;
  date: string;
  diff: number; // จำนวนวันจากวันนี้ (ติดลบ = เลยกำหนด)
  status: RecordStatus;
  service: string;
  device: Equipment;
}

/** คำขอเลื่อน / ข้ามรอบ */
export interface ScheduleChangeInfo {
  id: string;
  requestId: string;
  type: 'POSTPONE' | 'SKIP';
  fromDate: string;
  toDate: string | null;
  reason: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  requestedBy: string;
  reviewedBy: string | null;
  reviewedAt: number | null;
  reviewNote: string;
  createdAt: number;
}
