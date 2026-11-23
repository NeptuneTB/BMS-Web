/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   นิยามข้อมูลรอบตรวจ ผลตรวจ (ผ่าน/ไม่ผ่าน) สถานะการอนุมัติ และคำขอเลื่อน/ข้ามรอบ —
 *   ค่าที่แสดงบนจอเป็นภาษาไทย
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
export type OccurrenceStatus =
  | 'วางแผนแล้ว'     // PLANNED
  | 'มอบหมายแล้ว'    // ASSIGNED
  | 'กำลังดำเนินการ' // IN_PROGRESS
  | 'รออนุมัติ'      // PENDING_APPROVAL (ส่งผลตรวจแล้ว รอ Admin อนุมัติ)
  | 'เสร็จสิ้น'      // COMPLETED
  | 'เลยกำหนด'      // OVERDUE
  | 'ยกเลิก'         // CANCELLED
  | 'ข้าม'           // SKIPPED
/** ผลตรวจแต่ละหัวข้อของ checklist เป็น true/false เท่านั้น — แสดงผลด้วย CHECK_RESULT_LABEL */
export type CheckResult = boolean
export const CHECK_RESULT_LABEL: Record<'true' | 'false', string> = { true: 'ผ่าน', false: 'ไม่ผ่าน' }

/** สถานะการอนุมัติของ Admin (ผลตรวจ / คำขอเลื่อน-ข้ามรอบ / การปิด Work Order) */
export type ApprovalStatus =
  | 'รออนุมัติ'   // PENDING
  | 'อนุมัติแล้ว' // APPROVED
  | 'ไม่อนุมัติ'  // REJECTED

/** คำขอเปลี่ยนกำหนดรอบตรวจ (Technician ส่ง, Admin อนุมัติ) */
export type ScheduleChangeType =
  | 'เลื่อนกำหนด' // POSTPONE
  | 'ข้ามรอบ'     // SKIP

/** หัวข้อ checklist — คำตอบเป็น true/false เสมอ */
export interface InspectionTemplateItem { id: string; order: number; label: string; required: boolean }
export interface InspectionTemplate { id: string; code: string; name: string; version: number; items: InspectionTemplateItem[] }

/** รอบตรวจ */
export interface InspectionOccurrence {
  id: string
  maintenancePlanId: string
  equipmentId: string
  scheduledAt: string
  dueAt?: string
  status: OccurrenceStatus
  assignedTo?: string
  completedAt?: string
}
