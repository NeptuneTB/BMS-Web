export type OccurrenceStatus = 'PLANNED' | 'ASSIGNED' | 'IN_PROGRESS' | 'COMPLETED' | 'OVERDUE' | 'CANCELLED' | 'SKIPPED'
export type CheckResult = 'PASS' | 'FAIL' | 'NA'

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
