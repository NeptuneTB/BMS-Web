/** หมวดอุปกรณ์ (เมนูซ้าย) */
export enum DeviceCategory {
  Ups = 'ups',
  Battery = 'battery',
  Chiller = 'chiller',
  Electrical = 'electrical',
}

/** ชนิดฟอร์มกรอกข้อมูล: std = UPS/Battery/Chiller, trafo = หม้อแปลง, mdb = แรงต่ำ, hv = แรงสูง */
export enum FormType {
  Std = 'std',
  Trafo = 'trafo',
  Mdb = 'mdb',
  Hv = 'hv',
}
