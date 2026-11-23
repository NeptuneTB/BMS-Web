export type RecurrenceType =
  | 'ทุก N วัน'   // EVERY_N_DAYS
  | 'รายสัปดาห์' // WEEKLY
  | 'รายเดือน'   // MONTHLY
  | 'รายปี'      // YEARLY
  | 'กำหนดเอง'   // CUSTOM
export type RecurrenceBasis =
  | 'ตามรอบคงที่'       // FIXED
  | 'นับจากวันที่ทำเสร็จ' // COMPLETION_BASED

/** แผนบำรุงรักษา */
export interface MaintenancePlan {
  id: string
  equipmentId: string
  templateId: string
  recurrenceType: RecurrenceType
  interval: number
  basis: RecurrenceBasis
  effectiveFrom: string
  assignedUserId?: string
  assignedTeamId?: string
  active: boolean
}
