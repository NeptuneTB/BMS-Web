/** ชนิดรอบตรวจ — ผู้สร้างเลือกเอง; รอบถัดไปนับจากวันที่กำหนดไว้เสมอ */
export type RecurrenceType =
  | 'ทุก N วัน'   // EVERY_N_DAYS
  | 'รายสัปดาห์' // WEEKLY
  | 'รายเดือน'   // MONTHLY
  | 'รายปี'      // YEARLY
  | 'กำหนดเอง'   // CUSTOM

/** แผนบำรุงรักษา */
export interface MaintenancePlan {
  id: string
  equipmentId: string
  templateId: string
  recurrenceType: RecurrenceType
  interval: number
  effectiveFrom: string
  assignedUserId?: string
  assignedTeamId?: string
  active: boolean
}
