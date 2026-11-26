/** หมวดอุปกรณ์ (เมนูซ้าย) */
export const DeviceCategory = {
  Ups: 'ups',
  Battery: 'battery',
  Chiller: 'chiller',
  Electrical: 'electrical',
} as const;
export type DeviceCategory = (typeof DeviceCategory)[keyof typeof DeviceCategory];

/** ชนิดฟอร์มกรอกข้อมูล: std = UPS/Battery/Chiller, trafo = หม้อแปลง, mdb = แรงต่ำ, hv = แรงสูง */
export const FormType = {
  Std: 'std',
  Trafo: 'trafo',
  Mdb: 'mdb',
  Hv: 'hv',
} as const;
export type FormType = (typeof FormType)[keyof typeof FormType];
