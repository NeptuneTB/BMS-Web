import type { InspectionField } from '../../entities/inspection-form.entity.ts';

/** ฟอร์มตรวจสอบหม้อแปลง 1 และ 2 (FORM_TRAFO) */
export const FORM_TRAFO: InspectionField[] = [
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
