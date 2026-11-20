export type WorkOrderStatus = 'OPEN' | 'TRIAGED' | 'ASSIGNED' | 'IN_PROGRESS' | 'ON_HOLD' | 'COMPLETED' | 'VERIFIED' | 'CLOSED' | 'CANCELLED'
export type WorkOrderPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'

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
