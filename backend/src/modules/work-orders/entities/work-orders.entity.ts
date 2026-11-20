/** Work Order */
export interface WorkOrdersEntity {
  id: string;
  code: string;
  equipmentId: string;
  occurrenceId?: string;
  title: string;
  description: string;
  priority: string; // WorkOrderPriority
  status: string; // WorkOrderStatus
  assignedTo?: string;
  requestedBy: string;
  dueAt?: Date;
  closedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
