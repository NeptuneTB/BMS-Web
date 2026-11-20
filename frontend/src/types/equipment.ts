export type EquipmentStatus = 'ACTIVE' | 'INACTIVE' | 'UNDER_MAINTENANCE' | 'RETIRED'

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
