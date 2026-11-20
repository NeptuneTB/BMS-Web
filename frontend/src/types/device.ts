export type DeviceCategory = 'ups' | 'battery' | 'chiller' | 'electrical'
export type FormType = 'std' | 'trafo' | 'mdb' | 'hv'

/** อุปกรณ์ */
export interface Device {
  id: string
  cat: DeviceCategory
  name: string
  tag?: string
  form: FormType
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
  level?: number
  opts?: string[]
  other?: boolean
  cols?: number
}
