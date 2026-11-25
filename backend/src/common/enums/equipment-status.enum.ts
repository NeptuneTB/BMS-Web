/** สถานะอุปกรณ์ */
export const EquipmentStatus = {
  Active: 'ACTIVE',
  Inactive: 'INACTIVE',
  UnderMaintenance: 'UNDER_MAINTENANCE',
  Retired: 'RETIRED',
} as const;
export type EquipmentStatus = (typeof EquipmentStatus)[keyof typeof EquipmentStatus];
