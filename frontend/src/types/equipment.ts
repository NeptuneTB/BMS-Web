export type EquipmentStatus =
  | 'ใช้งาน'          // ACTIVE
  | 'ไม่ใช้งาน'       // INACTIVE
  | 'อยู่ระหว่างซ่อม' // UNDER_MAINTENANCE
  | 'ปลดระวาง'       // RETIRED

/** อุปกรณ์ (ทะเบียน) */
export interface Equipment {
  id: string
  code: string
  name: string
  categoryId: string
  typeId: string
  modelId?: string
  serialNumber?: string
  locationId: string
  installedAt?: string
  warrantyUntil?: string
  criticality?: string
  status: EquipmentStatus
}
