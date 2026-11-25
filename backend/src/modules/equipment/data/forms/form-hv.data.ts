import type { InspectionField } from '../../entities/inspection-form.entity.ts';

/** ฟอร์มตรวจสอบระบบไฟฟ้าแรงสูง (FORM_HV) */
export const FORM_HV: InspectionField[] = [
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
