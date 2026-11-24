/** ข้อมูลอ้างอิงอุปกรณ์ */
export interface EquipmentCatalogEntity {
  id: string;
  kind: 'category' | 'type' | 'manufacturer' | 'model';
  parentId?: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}
