import type { InspectionField } from '../../entities/inspection-form.entity.ts';

/** ฟอร์มตรวจสอบระบบไฟฟ้าแรงต่ำ MDB (FORM_MDB) */
export const FORM_MDB: InspectionField[] = [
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
