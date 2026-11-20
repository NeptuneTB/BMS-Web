export type RecurrenceType = 'EVERY_N_DAYS' | 'WEEKLY' | 'MONTHLY' | 'YEARLY' | 'CUSTOM'
export type RecurrenceBasis = 'FIXED' | 'COMPLETION_BASED'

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
