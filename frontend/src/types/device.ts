/** อุปกรณ์ / แบบฟอร์มตรวจ — ชนิดข้อมูลกลางอยู่ที่ @bms/shared (ใช้ร่วมกับ backend) */
export type { Device, DeviceCategory, FormType, InspectionField, InspectionFieldKind } from '@bms/shared'

/** ค่าที่กรอกในแต่ละหัวข้อของฟอร์มตรวจสอบ */
export interface InspectionValue {
  status?: "" | "ปกติ" | "ต้องปรับปรุง";
  text?: string;
  checked?: string[];
  otherText?: string;
  installed?: boolean;
}
