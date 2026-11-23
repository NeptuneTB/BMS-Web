export type OccurrenceStatus =
  | 'วางแผนแล้ว'     // PLANNED
  | 'มอบหมายแล้ว'    // ASSIGNED
  | 'กำลังดำเนินการ' // IN_PROGRESS
  | 'เสร็จสิ้น'      // COMPLETED
  | 'เลยกำหนด'      // OVERDUE
  | 'ยกเลิก'         // CANCELLED
  | 'ข้าม'           // SKIPPED
export type CheckResult =
  | 'ผ่าน'          // PASS
  | 'ไม่ผ่าน'       // FAIL
  | 'ไม่เกี่ยวข้อง' // NA

export interface InspectionTemplateItem { id: string; order: number; label: string; answerType: string; required: boolean }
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
