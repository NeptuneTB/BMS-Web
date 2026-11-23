/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   นิยามข้อมูลอุปกรณ์ตาม mockup (ชื่อ หมวด Model S/N ตำแหน่ง) และหัวข้อในแบบฟอร์มตรวจไฟฟ้า
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - api/equipment.api.ts
 *   - components/detail/DetailHeader.tsx
 *   - components/detail/MoreMenu.tsx
 *   - components/detail/sections/InspectionSection.tsx
 *   - components/detail/sections/RequestSection.tsx
 *   - config/routes.ts
 *   - constants/categories.ts
 *   - mocks/handlers.ts
 *   - mocks/seed.ts
 *   - pages/category/CategoryPage.tsx
 *   - pages/my-request/AddRequestForm.tsx
 *   - types/notification.ts
 *   - …และอีก 2 ไฟล์ (ดู docs/code-guide/file-map.md)
 * ── จบคู่มือไฟล์ ──
 */
export type DeviceCategory = 'ups' | 'battery' | 'chiller' | 'electrical'
export type FormType = 'std' | 'trafo' | 'mdb' | 'hv'

/** อุปกรณ์ */
export interface Device {
  id: string
  cat: DeviceCategory
  name: string
  /** ป้ายแยกอุปกรณ์ชื่อซ้ำ เช่น FCU-01 */
  tag?: string
  /** std = ฟอร์มมาตรฐาน (UPS/Battery/Chiller), trafo / mdb / hv = ฟอร์มตรวจสอบไฟฟ้า */
  form: FormType
  /** มีแถว Detail (Model / S/N) หรือไม่ */
  hasDetail: boolean
  model: string
  sn: string
  location: string
}

export type InspectionFieldKind = 'status' | 'header' | 'options' | 'text' | 'ohm'

/** หัวข้อในฟอร์มตรวจสอบไฟฟ้า */
export interface InspectionField {
  k: string
  label: string
  kind: InspectionFieldKind
  /** ระดับย่อหน้า 0 / 1 / 2 */
  level?: number
  opts?: string[]
  /** มีตัวเลือก "อื่นๆ" + ช่องกรอก */
  other?: boolean
  /** แสดงตัวเลือกเป็น 2 คอลัมน์ */
  cols?: number
  /** มีช่องติ๊ก "มีอุปกรณ์" ท้ายชื่อหัวข้อ */
  installed?: boolean
  /** มีช่องกรอกข้อความท้ายชื่อหัวข้อ (ใช้คู่กับ installed) */
  otherText?: boolean
}

/** ค่าที่กรอกในแต่ละหัวข้อของฟอร์มตรวจสอบ */
export interface InspectionValue {
  status?: "" | "ปกติ" | "ต้องปรับปรุง";
  text?: string;
  checked?: string[];
  otherText?: string;
  installed?: boolean;
}
