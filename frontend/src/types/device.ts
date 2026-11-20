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
  /** ok = ปกติ, fix = ต้องปรับปรุง */
  status?: '' | 'ok' | 'fix'
  text?: string
  checked?: string[]
  otherText?: string
  installed?: boolean
}
