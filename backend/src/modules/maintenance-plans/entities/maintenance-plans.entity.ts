/** แผนบำรุงรักษา */
export interface MaintenancePlansEntity {
  id: string;
  equipmentId: string;
  templateId: string;
  recurrenceType: string;
  interval: number;
  basis: string; // FIXED | COMPLETION_BASED
  effectiveFrom: Date;
  assignedTeamId?: string;
  assignedUserId?: string;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}
