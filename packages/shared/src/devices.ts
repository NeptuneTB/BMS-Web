/**
 * ข้อมูลอุปกรณ์ที่ใช้ร่วมกันทั้ง backend และ frontend
 * - ชนิดข้อมูลอุปกรณ์ / แบบฟอร์มตรวจไฟฟ้า
 * - รายการอุปกรณ์ 17 ตัว (ล็อกไว้ตายตัว) + แบบฟอร์มตรวจ + ตัวเลือก Service
 */

/** หมวดอุปกรณ์ (เมนูซ้าย) */
export type DeviceCategory = 'ups' | 'battery' | 'chiller' | 'electrical';
/** ชนิดแบบฟอร์มตรวจ: std = UPS/Battery/Chiller, trafo = หม้อแปลง, mdb = แรงต่ำ, hv = แรงสูง */
export type FormType = 'std' | 'trafo' | 'mdb' | 'hv';

/** อุปกรณ์ 1 ตัว (UPS 1, Battery 2, หม้อแปลง 1 ฯลฯ) */
export interface Device {
  /** รหัส เช่น ups-1, elec-3 */
  id: string;
  cat: DeviceCategory;
  name: string;
  /** ป้ายแยกอุปกรณ์ชื่อซ้ำ เช่น FCU-01 */
  tag?: string;
  form: FormType;
  /** มีแถว Detail (Model / S/N) หรือไม่ */
  hasDetail: boolean;
  model: string;
  sn: string;
  location: string;
}

export type InspectionFieldKind = 'status' | 'header' | 'options' | 'text' | 'ohm';

/** หัวข้อในฟอร์มตรวจสอบไฟฟ้า 1 แถว */
export interface InspectionField {
  k: string;
  label: string;
  kind: InspectionFieldKind;
  /** ระดับย่อหน้า 0 / 1 / 2 */
  level?: number;
  opts?: string[];
  /** มีตัวเลือก "อื่นๆ" + ช่องกรอก */
  other?: boolean;
  /** แสดงตัวเลือกเป็น 2 คอลัมน์ */
  cols?: number;
  /** มีช่องติ๊ก "มีอุปกรณ์" ท้ายชื่อหัวข้อ */
  installed?: boolean;
  /** มีช่องกรอกข้อความท้ายชื่อหัวข้อ (ใช้คู่กับ installed) */
  otherText?: boolean;
}

/** หมวดอุปกรณ์ในเมนูซ้าย (ลำดับการแสดง) */
export const CATEGORIES: readonly { key: DeviceCategory; label: string }[] = [
  { key: 'ups', label: 'UPS' },
  { key: 'battery', label: 'Battery' },
  { key: 'chiller', label: 'Chiller' },
  { key: 'electrical', label: 'Electrical System' },
];

/** ชื่อหมวดจาก key */
export function catLabel(key: string) {
  return CATEGORIES.find((c) => c.key === key)?.label ?? key;
}

/** ชื่อแสดงผลอุปกรณ์ (ต่อ tag ถ้ามีชื่อซ้ำ) เช่น Fan Coil Unit (FCU) [FCU-01] */
export function devLabel(d: { name: string; tag?: string | null }) {
  return d.tag ? `${d.name} [${d.tag}]` : d.name;
}

/**
 * รายการอุปกรณ์ทั้งหมด: UPS (2) / Battery (4) / Chiller (7) / Electrical (4)
 * ล็อกไว้ตายตัว (รหัส / ชื่อ / หมวด) — แก้ได้แค่ model / sn / location
 * ใช้เป็นข้อมูลตั้งต้นตอนใส่ลงฐานข้อมูล (backend/prisma/seed.ts) และข้อมูลจำลองของหน้าเว็บ (frontend/src/mocks)
 */
export const DEVICES: readonly Device[] = [
  // ---- UPS ----
  { id: 'ups-1', cat: 'ups', name: 'UPS 1', form: 'std', hasDetail: true, model: 'Eaton 93PM-100', sn: 'EA93-2201-0457', location: 'ห้อง UPS ชั้น 1' },
  { id: 'ups-2', cat: 'ups', name: 'UPS 2', form: 'std', hasDetail: true, model: 'Eaton 93PM-100', sn: 'EA93-2201-0458', location: 'ห้อง UPS ชั้น 1' },

  // ---- Battery ----
  { id: 'battery-1', cat: 'battery', name: 'Battery 1', form: 'std', hasDetail: true, model: 'GS Battery SW1000 (12V 100Ah x 32)', sn: 'BT-A-23-0101', location: 'ห้องแบตเตอรี่ ชั้น 1' },
  { id: 'battery-2', cat: 'battery', name: 'Battery 2', form: 'std', hasDetail: true, model: 'GS Battery SW1000 (12V 100Ah x 32)', sn: 'BT-A-23-0102', location: 'ห้องแบตเตอรี่ ชั้น 1' },
  { id: 'battery-3', cat: 'battery', name: 'Battery 3', form: 'std', hasDetail: true, model: 'Yuasa REC36-12 (12V 36Ah x 40)', sn: 'BT-B-23-0203', location: 'ห้องแบตเตอรี่ ชั้น 1' },
  { id: 'battery-4', cat: 'battery', name: 'Battery 4', form: 'std', hasDetail: true, model: 'Yuasa REC36-12 (12V 36Ah x 40)', sn: 'BT-B-23-0204', location: 'ห้องแบตเตอรี่ ชั้น 1' },

  // ---- Chiller ----
  { id: 'chiller-1', cat: 'chiller', name: 'Chiller No.1', form: 'std', hasDetail: true, model: 'Carrier 30XA-252', sn: 'CR30-19-004521', location: 'ห้อง Chiller ดาดฟ้า' },
  { id: 'chiller-2', cat: 'chiller', name: 'Chiller No.2', form: 'std', hasDetail: true, model: 'Carrier 30XA-252', sn: 'CR30-19-004522', location: 'ห้อง Chiller ดาดฟ้า' },
  { id: 'chiller-3', cat: 'chiller', name: 'Chilled Water Pump (CHP) and VSD (18.5 kW)', form: 'std', hasDetail: true, model: 'Grundfos NK 80-200 / Danfoss FC-102', sn: 'GF-CHP-20-3318', location: 'ห้องปั๊ม ชั้น 1' },
  { id: 'chiller-4', cat: 'chiller', name: 'Condenser Water Pump (CDP) and VSD (15 kW)', form: 'std', hasDetail: true, model: 'Grundfos NK 65-200 / ABB ACS580', sn: 'GF-CDP-20-3319', location: 'ห้องปั๊ม ชั้น 1' },
  { id: 'chiller-5', cat: 'chiller', name: 'Cooling tower and VSD', form: 'std', hasDetail: true, model: 'Liang Chi LBC-125 / Danfoss VLT', sn: 'LC-CT-18-0072', location: 'ดาดฟ้า (Roof)' },
  { id: 'chiller-6', cat: 'chiller', name: 'Fan Coil Unit (FCU)', tag: 'FCU-01', form: 'std', hasDetail: true, model: 'Daikin FWF06', sn: 'DK-FCU-0611', location: 'ห้องประชุม ชั้น 2' },
  { id: 'chiller-7', cat: 'chiller', name: 'Fan Coil Unit (FCU)', tag: 'FCU-02', form: 'std', hasDetail: true, model: 'Daikin FWF06', sn: 'DK-FCU-0612', location: 'ห้องควบคุม ชั้น 2' },

  // ---- Electrical (form ตรวจไฟฟ้า: mdb = แรงต่ำ, hv = แรงสูง, trafo = หม้อแปลง) ----
  { id: 'elec-1', cat: 'electrical', name: 'ระบบไฟฟ้าแรงต่ำ MDB', form: 'mdb', hasDetail: false, model: '', sn: '', location: 'ห้องไฟฟ้า ชั้น 1' },
  { id: 'elec-2', cat: 'electrical', name: 'ระบบไฟฟ้าแรงสูง', form: 'hv', hasDetail: false, model: '', sn: '', location: 'หน้าอาคาร (เสาไฟฟ้าแรงสูง)' },
  { id: 'elec-3', cat: 'electrical', name: 'หม้อแปลง 1', form: 'trafo', hasDetail: true, model: 'ABB Resibloc 1000 kVA 22kV/416V', sn: 'TR-ABB-0721-1', location: 'ลานหม้อแปลง ด้านหลังอาคาร' },
  { id: 'elec-4', cat: 'electrical', name: 'หม้อแปลง 2', form: 'trafo', hasDetail: true, model: 'ABB Resibloc 1000 kVA 22kV/416V', sn: 'TR-ABB-0721-2', location: 'ลานหม้อแปลง ด้านหลังอาคาร' },
];

/** ฟอร์มตรวจสอบหม้อแปลง 1 และ 2 (FORM_TRAFO) */
const FORM_TRAFO: InspectionField[] = [
  { k: 'tr', label: 'หม้อแปลง', kind: 'status' },
  { k: 'tr_v', label: 'แรงดัน', level: 1, kind: 'text' },
  {
    k: 'tr_type',
    label: 'ชนิด',
    level: 1,
    kind: 'options',
    opts: ['Oil Type', 'Dry Type'],
    other: true,
  },
  { k: 'tr_vg', label: 'Vector Group', level: 1, kind: 'text' },
  {
    k: 'install',
    label: 'การติดตั้ง',
    kind: 'options',
    opts: ['นั่งร้าน', 'แบบแขวน', 'ลานหม้อแปลง', 'ในห้องหม้อแปลง'],
    cols: 2,
  },
  {
    k: 'prot',
    label: 'เครื่องป้องกันกระแสเกินด้านไฟเข้าแบบ',
    kind: 'options',
    opts: ['ดรอฟเอาท์ฟิวส์คัตเอาท์', 'สวิทช์เกียร์'],
  },
  { k: 'lv_conn', label: 'การต่อสายแรงต่ำออกจากหม้อแปลง', kind: 'status' },
  {
    k: 'arrester',
    label: 'การติดตั้งล่อฟ้าแรงสูง (Lightning Arrest)',
    kind: 'status',
  },
  { k: 'dofco', label: 'การติดตั้งดรอฟเอาท์ฟิวส์คัตเอาท์', kind: 'status' },
  { k: 'lvsw', label: 'การติดตั้งสวิตซ์แรงต่ำหรือเบรกเกอร์', kind: 'status' },
  {
    k: 'gnd_tank',
    label: 'การประกอบสายดินกับตัวถังหม้อแปลงและล่อฟ้าแรงสูง',
    kind: 'status',
  },
  {
    k: 'gnd_lv',
    label: 'วัดค่าความต้านทานของสายดินแรงต่ำระบบกราวด์',
    kind: 'status',
  },
  {
    k: 'gnd_hv',
    label: 'วัดค่าความต้านทานของสายดินแรงสูงระบบกราวด์',
    kind: 'status',
  },
  { k: 'ext', label: 'สภาพภายนอกหม้อแปลง', kind: 'header' },
  { k: 'ext_sil', label: 'สารดูดความชื้น', level: 1, kind: 'status' },
  { k: 'ext_bush', label: 'สภาพพูชชิ่ง', level: 1, kind: 'status' },
  { k: 'ext_oil', label: 'การรั่วซึมของน้ำมันหม้อแปลง', level: 1, kind: 'status' },
  { k: 'cons', label: 'การประกอบคอน', kind: 'status' },
];

/** ฟอร์มตรวจสอบระบบไฟฟ้าแรงต่ำ MDB (FORM_MDB) */
const FORM_MDB: InspectionField[] = [
  {
    k: 'wiring',
    label: 'การพาดสาย',
    kind: 'options',
    opts: ['Rack', 'Cable Ladder', 'Cable Tray', 'Wire way'],
    cols: 2,
  },
  { k: 'wire_cond', label: 'สภาพสาย', level: 1, kind: 'status' },
  { k: 'wire_fix', label: 'ลักษณะและสภาพการจับยึด', level: 1, kind: 'status' },
  { k: 'lv_arr', label: 'การติดตั้งล่อฟ้าแรงต่ำ', kind: 'status' },
  { k: 'gnd_n', label: 'การประกอบสายดินและสายนิวทรัลแรงต่ำ', kind: 'status' },
  { k: 'earth_r', label: 'ความต้านทานของการต่อลงดิน', kind: 'ohm' },
  { k: 'main_h', label: 'อุปกรณ์ตัดตอนและป้องกันหลัก :', kind: 'header' },
  {
    k: 'floor_sw',
    label: 'ตู้สวิตซ์แบบติดตั้งบนพื้น',
    level: 1,
    kind: 'status',
    installed: true,
  },
  {
    k: 'mccb',
    label: 'เมนเซอร์กิตเบรกเกอร์',
    level: 1,
    kind: 'status',
    installed: true,
  },
  { k: 'mcb', label: 'MCB', level: 1, kind: 'status', installed: true },
  { k: 'fuse', label: 'ฟิวส์', level: 1, kind: 'status', installed: true },
  {
    k: 'sw_gnd',
    label: 'สายดินของแผงสวิตช์',
    level: 1,
    kind: 'status',
    installed: true,
  },
  { k: 'ground_rod', label: 'หลักดิน', level: 2, kind: 'status' },
  { k: 'thw', label: 'สายต่อไปยังหลักดิน THW', level: 2, kind: 'status' },
  { k: 'pf_h', label: 'PF Control for T1B1, T2B2', kind: 'header' },
  {
    k: 'pf_abb',
    label: 'Power factor control ABB RVS 6',
    level: 1,
    kind: 'status',
    installed: true,
  },
  {
    k: 'cap_abb',
    label: 'Capacitor ABB',
    level: 1,
    kind: 'status',
    installed: true,
  },
];

/** ฟอร์มตรวจสอบระบบไฟฟ้าแรงสูง (FORM_HV) */
const FORM_HV: InspectionField[] = [
  { k: 'air', label: 'สายอากาศ', kind: 'header' },
  { k: 'pole', label: 'สภาพเสา', level: 1, kind: 'status' },
  { k: 'head', label: 'อุปกรณ์หัวเสา', level: 1, kind: 'status' },
  { k: 'brace', label: 'การประกอบชุดยึดโยง', level: 1, kind: 'status' },
  {
    k: 'span',
    label: 'การพาดเสา (สภาพสาย ระยะหย่อนยาน)',
    level: 1,
    kind: 'status',
  },
  {
    k: 'clear',
    label: 'ระยะห่างของสายกับอาคาร สิ่งก่อสร้าง หรือต้นไม้',
    level: 1,
    kind: 'status',
  },
  { k: 'arr', label: 'การติดตั้งล่อฟ้า', level: 1, kind: 'status' },
  { k: 'joint', label: 'สภาพของจุดต่อสาย', level: 1, kind: 'status' },
  { k: 'gnd', label: 'การต่อลงดิน', level: 1, kind: 'status' },
  { k: 'hvgnd', label: 'ระบบกราวด์แรงสูง', level: 1, kind: 'status' },
  {
    k: 'iso_h',
    label: 'การติดตั้งเครื่องปลดวงจรต้นทาง (ส่วนของผู้ใช้ไฟ)',
    kind: 'header',
  },
  {
    k: 'dofco',
    label: 'ดรอฟเอาท์ฟิวส์คัตเอาท์',
    level: 1,
    kind: 'status',
    installed: true,
  },
  { k: 'sw', label: 'สวิตซ์ตัดตอน', level: 1, kind: 'status', installed: true },
  { k: 'rmu', label: 'RMU', level: 1, kind: 'status', installed: true },
  {
    k: 'other',
    label: 'อื่นๆ',
    level: 1,
    kind: 'status',
    installed: true,
    otherText: true,
  },
];


/** ฟอร์มตรวจสอบตามชนิด (std ไม่มีฟอร์มตรวจสอบ) */
export const FORMS: Partial<Record<FormType, readonly InspectionField[]>> = {
  trafo: FORM_TRAFO,
  mdb: FORM_MDB,
  hv: FORM_HV,
};

/** ตัวเลือก Service ของแต่ละอุปกรณ์ */
export function serviceOptions(id: string): string[] {
  if (id.startsWith('ups'))
    return [
      'Preventive Maintenance (PM)',
      'Load test & measurement',
      'Annual inspection',
    ];
  if (id.startsWith('battery'))
    return [
      'Battery inspection',
      'Battery discharge test',
      'Preventive Maintenance (PM)',
    ];
  if (id === 'chiller-1' || id === 'chiller-2')
    return ['Chiller PM', 'Refrigerant & pressure check', 'Tube cleaning'];
  if (id === 'chiller-3' || id === 'chiller-4')
    return [
      'Pump & VSD inspection',
      'Vibration check',
      'Preventive Maintenance (PM)',
    ];
  if (id === 'chiller-5')
    return ['Cooling tower inspection', 'Fan & VSD check', 'Basin cleaning'];
  if (id.startsWith('chiller'))
    return [
      'FCU cleaning',
      'Filter replacement',
      'Preventive Maintenance (PM)',
    ];
  if (id === 'elec-1')
    return ['MDB inspection', 'Earth resistance measurement', 'Thermal scan'];
  if (id === 'elec-2')
    return ['HV line inspection', 'Grounding inspection', 'Annual inspection'];
  return ['Transformer inspection', 'Oil & bushing check', 'Annual inspection'];
}
