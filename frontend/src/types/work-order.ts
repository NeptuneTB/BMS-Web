/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   นิยามข้อมูลงานซ่อม (Work Order) สถานะและความเร่งด่วนเป็นภาษาไทย
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
export type WorkOrderStatus =
  | 'เปิดงาน'        // OPEN
  | 'คัดกรองแล้ว'    // TRIAGED
  | 'มอบหมายแล้ว'    // ASSIGNED
  | 'กำลังดำเนินการ' // IN_PROGRESS
  | 'พักงาน'         // ON_HOLD
  | 'เสร็จสิ้น'      // COMPLETED
  | 'ตรวจรับแล้ว'    // VERIFIED
  | 'รออนุมัติปิดงาน' // PENDING_CLOSE_APPROVAL (Admin ต้องอนุมัติก่อนปิด)
  | 'ปิดงาน'         // CLOSED
  | 'ยกเลิก'         // CANCELLED
export type WorkOrderPriority = 'ต่ำ' | 'กลาง' | 'สูง' | 'สำคัญ'

/** Work Order */
export interface WorkOrder {
  id: string
  code: string
  equipmentId: string
  occurrenceId?: string
  title: string
  description: string
  priority: WorkOrderPriority
  status: WorkOrderStatus
  assignedTo?: string
  dueAt?: string
}
