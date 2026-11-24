/** ค่าตั้งระบบ */
export interface SettingsEntity {
  id: string;
  key: string;
  value: unknown;
  updatedBy: string;
  updatedAt: Date;
}
