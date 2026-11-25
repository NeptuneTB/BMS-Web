import type { Attachment } from './attachment'
import type { Device } from './device'
import type { RecordStatus } from './record'
import type { Role } from './user'

export type WorkOrderStatus =
  | 'เปิดงาน'          // OPEN
  | 'มอบหมายแล้ว'      // ASSIGNED
  | 'กำลังดำเนินการ'   // IN_PROGRESS
  | 'พักงาน'           // ON_HOLD
  | 'รออนุมัติปิดงาน'  // PENDING_CLOSE_APPROVAL (Admin ต้องอนุมัติก่อนปิด)
  | 'ปิดงาน'           // CLOSED
  | 'ยกเลิก'           // CANCELLED
export type WorkOrderPriority = 'ต่ำ' | 'กลาง' | 'สูง' | 'สำคัญ' // LOW | MEDIUM | HIGH | CRITICAL

export interface PersonRef {
  id: string
  username: string
  name: string
}

/** Work Order (ใบสั่งงานซ่อม) */
export interface WorkOrder {
  id: string
  /** เลขที่ เช่น WO-2026-0001 */
  code: string
  equipmentId: string
  equipment: Device
  requestId: string | null
  title: string
  description: string
  priority: WorkOrderPriority
  status: WorkOrderStatus
  assignedTo: PersonRef | null
  createdBy: PersonRef
  /** YYYY-MM-DD */
  dueDate: string | null
  /** ผลการซ่อม */
  repairNotes: string
  closedBy: string | null
  closedAt: number | null
  createdAt: number
  updatedAt: number
}

/** ประวัติของ Work Order */
export interface WorkOrderEvent {
  id: string
  actor: string | null
  /** created | assigned | updated | start | hold | request-close | approve-close | reject-close | close | cancel | comment */
  action: string
  fromStatus: WorkOrderStatus | null
  toStatus: WorkOrderStatus | null
  note: string
  createdAt: number
}

export interface WorkOrderDetail extends WorkOrder {
  request: { id: string; date: string; status: RecordStatus } | null
  events: WorkOrderEvent[]
  images: Attachment[]
  files: Attachment[]
}

/** ผู้ที่มอบหมายงานให้ได้ */
export interface Assignee extends PersonRef {
  role: Role
}
