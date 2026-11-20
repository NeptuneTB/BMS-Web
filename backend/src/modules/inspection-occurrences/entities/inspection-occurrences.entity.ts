/** รอบตรวจ */
export interface InspectionOccurrencesEntity {
  id: string;
  maintenancePlanId: string;
  equipmentId: string;
  scheduledAt: Date;
  dueAt?: Date;
  status: string; // OccurrenceStatus
  assignedTo?: string;
  generatedAt: Date;
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
