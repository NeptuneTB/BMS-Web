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
