/** แม่แบบการตรวจ */
export interface InspectionTemplatesEntity {
  id: string;
  code: string;
  name: string;
  equipmentTypeId?: string;
  version: number;
  items: unknown[]; // InspectionTemplateItem
  createdAt: Date;
  updatedAt: Date;
}
