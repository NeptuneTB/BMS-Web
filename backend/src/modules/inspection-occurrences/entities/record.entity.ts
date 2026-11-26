import type { RecordStatus } from '../../../common/enums/record-status.enum.ts';
import type { RecurrenceUnit } from '../../../common/enums/recurrence.enum.ts';
import type { Equipment } from '../../equipment/entities/equipment.entity.ts';

/** ผู้ลงนาม (Service Person / Customer) */
export interface SignatureBlock {
  company: string;
  name: string;
  signature: string;
  date: string;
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
  date: string;
  status: RecordStatus;
  service: string;
  description: string;
  location: string;
  servicePerson: SignatureBlock;
  customer: SignatureBlock;
  inspection: Record<string, unknown>;
  images: AttachmentInfo[];
  files: AttachmentInfo[];
  createdBy: string;
  createdAt: number;
  autoConfirmHours: number | null;
  submittedAt: number | null;
  confirmedBy: string | null;
  confirmedAt: number | null;
  recurrence: { unit: RecurrenceUnit; interval: number } | null;
  seriesSeq: number | null;
  plannedDate: string | null;
  pendingChange: ScheduleChangeInfo | null;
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
  diff: number;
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
