# `frontend/src/mocks/seed.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/mocks/`](README.md) · ไฟล์จริง: [`frontend/src/mocks/seed.ts`](../../../../../frontend/src/mocks/seed.ts)

## ไฟล์นี้ทำอะไร

ข้อมูลตั้งต้นของ backend ปลอม (ยกมาจาก mockup): รายชื่ออุปกรณ์ 17 ตัว, แบบฟอร์มตรวจไฟฟ้า 3 แบบ, บัญชีทดสอบ 11 บัญชี,
ไฟล์ตัวอย่าง, และตัวสร้าง Request ตัวอย่างของเดือนที่แล้ว / เดือนนี้ / เดือนหน้า (วันที่อิงจากวันที่เปิดเว็บครั้งแรก)
ใช้ครั้งเดียวตอนยังไม่มีข้อมูลในเบราว์เซอร์ หลังจากนั้นข้อมูลอยู่ใน localStorage

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/types/device.ts`](../types/device.ts.md)
- [`frontend/src/types/record.ts`](../types/record.ts.md)
- [`frontend/src/types/user.ts`](../types/user.ts.md)
- [`frontend/src/utils/date.ts`](../utils/date.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/mocks/handlers.ts`](handlers.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1–3**

```ts
/* =====================================================================
   ข้อมูลจำลองสำหรับทดสอบระบบ (ยกมาจาก mockup data.js) — ลบทั้งโฟลเดอร์ mocks ได้เมื่อต่อ backend จริง
   ===================================================================== */
```

คอมเมนต์หัวไฟล์ — ลบทั้งโฟลเดอร์ mocks ได้เมื่อต่อ backend จริง

**บรรทัด 4**

```ts
import type { User } from '../types/user'
```

ดึงนิยามผู้ใช้

**บรรทัด 5**

```ts
import type { Device, FormType, InspectionField, InspectionValue } from '../types/device'
```

ดึงนิยามอุปกรณ์ แบบฟอร์ม และค่าที่กรอก

**บรรทัด 6**

```ts
import type { MaintenanceRecord } from '../types/record'
```

ดึงนิยาม Request

**บรรทัด 7**

```ts
import { ymd } from '../utils/date'
```

ดึงตัวช่วยแปลงวันที่เป็น ปี-เดือน-วัน

**บรรทัด 9**

```ts
/** บัญชีในฐานข้อมูลจำลอง (เก็บรหัสผ่านไว้ตรวจตอนล็อกอิน) */
```

คอมเมนต์

**บรรทัด 10**

```ts
export type MockAccount = User & { password: string }
```

MockAccount = บัญชีผู้ใช้ + รหัสผ่าน (เก็บรหัสผ่านไว้ตรวจตอนล็อกอิน — ระบบจริงจะเก็บเป็น hash)

**บรรทัด 12**

```ts
/** ไฟล์แนบในฐานข้อมูลจำลอง: seed = ไฟล์ตัวอย่างใน mocks/assets, blob = ไฟล์ที่อัปโหลด (IndexedDB) */
```

คอมเมนต์

**บรรทัด 13**

```ts
export type MockAttachment = { id: string; name: string; mime: string; size: number; src: 'seed' | 'blob'; key?: string }
```

MockAttachment = ไฟล์แนบในฐานข้อมูลจำลอง: แหล่ง seed (ไฟล์ตัวอย่าง อ้างด้วย key) หรือ blob (ไฟล์ที่อัปโหลด)

**บรรทัด 14**

```ts
export type MockRecord = Omit<MaintenanceRecord, 'images' | 'files'> & { images: MockAttachment[]; files: MockAttachment[] }
```

MockRecord = Request แบบเดียวกับของหน้าเว็บ แต่รูปและเอกสารเป็น MockAttachment

**บรรทัด 16**

```ts
export interface MockDb {
```

เริ่มนิยามฐานข้อมูลจำลองทั้งก้อน

**บรรทัด 17**

```ts
  version: number
```

เลขรุ่นของข้อมูล

**บรรทัด 18**

```ts
  accounts: MockAccount[]
```

รายการบัญชี

**บรรทัด 19–20**

```ts
  /** ค่าที่แก้ไขได้ของอุปกรณ์ (Model / S/N / Location) */
  devices: Record<string, Pick<Device, 'model' | 'sn' | 'location'>>
```

ค่าที่แก้ของอุปกรณ์ (Model / S/N / ตำแหน่ง) แยกเก็บตามรหัสอุปกรณ์

**บรรทัด 21**

```ts
  records: MockRecord[]
```

รายการ Request

**บรรทัด 22**

```ts
  seq: { rec: number; acc: number }
```

ตัวนับสำหรับออกรหัสใหม่ของ Request และบัญชี

**บรรทัด 23**

```ts
}
```

ปิดนิยาม

**บรรทัด 25**

```ts
/* ---------- อุปกรณ์ ---------- */
```

คอมเมนต์หัวกลุ่มอุปกรณ์

**บรรทัด 26**

```ts
export const DEVICES: Device[] = [
```

เริ่มรายการอุปกรณ์ DEVICES

**บรรทัด 27–28**

```ts
  { id: 'ups-1', cat: 'ups', name: 'UPS 1', form: 'std', hasDetail: true, model: 'Eaton 93PM-100', sn: 'EA93-2201-0457', location: 'ห้อง UPS ชั้น 1' },
  { id: 'ups-2', cat: 'ups', name: 'UPS 2', form: 'std', hasDetail: true, model: 'Eaton 93PM-100', sn: 'EA93-2201-0458', location: 'ห้อง UPS ชั้น 1' },
```

UPS 2 ตัว (แบบฟอร์มมาตรฐาน มี Detail)

**บรรทัด 30–33**

```ts
  { id: 'battery-1', cat: 'battery', name: 'Battery 1', form: 'std', hasDetail: true, model: 'GS Battery SW1000 (12V 100Ah x 32)', sn: 'BT-A-23-0101', location: 'ห้องแบตเตอรี่ ชั้น 1' },
  { id: 'battery-2', cat: 'battery', name: 'Battery 2', form: 'std', hasDetail: true, model: 'GS Battery SW1000 (12V 100Ah x 32)', sn: 'BT-A-23-0102', location: 'ห้องแบตเตอรี่ ชั้น 1' },
  { id: 'battery-3', cat: 'battery', name: 'Battery 3', form: 'std', hasDetail: true, model: 'Yuasa REC36-12 (12V 36Ah x 40)', sn: 'BT-B-23-0203', location: 'ห้องแบตเตอรี่ ชั้น 1' },
  { id: 'battery-4', cat: 'battery', name: 'Battery 4', form: 'std', hasDetail: true, model: 'Yuasa REC36-12 (12V 36Ah x 40)', sn: 'BT-B-23-0204', location: 'ห้องแบตเตอรี่ ชั้น 1' },
```

Battery 4 ตัว

**บรรทัด 35–41**

```ts
  { id: 'chiller-1', cat: 'chiller', name: 'Chiller No.1', form: 'std', hasDetail: true, model: 'Carrier 30XA-252', sn: 'CR30-19-004521', location: 'ห้อง Chiller ดาดฟ้า' },
  { id: 'chiller-2', cat: 'chiller', name: 'Chiller No.2', form: 'std', hasDetail: true, model: 'Carrier 30XA-252', sn: 'CR30-19-004522', location: 'ห้อง Chiller ดาดฟ้า' },
  { id: 'chiller-3', cat: 'chiller', name: 'Chilled Water Pump (CHP) and VSD (18.5 kW)', form: 'std', hasDetail: true, model: 'Grundfos NK 80-200 / Danfoss FC-102', sn: 'GF-CHP-20-3318', location: 'ห้องปั๊ม ชั้น 1' },
  { id: 'chiller-4', cat: 'chiller', name: 'Condenser Water Pump (CDP) and VSD (15 kW)', form: 'std', hasDetail: true, model: 'Grundfos NK 65-200 / ABB ACS580', sn: 'GF-CDP-20-3319', location: 'ห้องปั๊ม ชั้น 1' },
  { id: 'chiller-5', cat: 'chiller', name: 'Cooling tower and VSD', form: 'std', hasDetail: true, model: 'Liang Chi LBC-125 / Danfoss VLT', sn: 'LC-CT-18-0072', location: 'ดาดฟ้า (Roof)' },
  { id: 'chiller-6', cat: 'chiller', name: 'Fan Coil Unit (FCU)', tag: 'FCU-01', form: 'std', hasDetail: true, model: 'Daikin FWF06', sn: 'DK-FCU-0611', location: 'ห้องประชุม ชั้น 2' },
  { id: 'chiller-7', cat: 'chiller', name: 'Fan Coil Unit (FCU)', tag: 'FCU-02', form: 'std', hasDetail: true, model: 'Daikin FWF06', sn: 'DK-FCU-0612', location: 'ห้องควบคุม ชั้น 2' },
```

หมวด Chiller 7 ตัว: Chiller 2 ตัว, ปั๊มน้ำเย็น, ปั๊มน้ำคอนเดนเซอร์, Cooling tower, Fan Coil 2 ตัว (ชื่อซ้ำ จึงมี tag FCU-01 / FCU-02)

**บรรทัด 43–46**

```ts
  { id: 'elec-1', cat: 'electrical', name: 'ระบบไฟฟ้าแรงต่ำ MDB', form: 'mdb', hasDetail: false, model: '', sn: '', location: 'ห้องไฟฟ้า ชั้น 1' },
  { id: 'elec-2', cat: 'electrical', name: 'ระบบไฟฟ้าแรงสูง', form: 'hv', hasDetail: false, model: '', sn: '', location: 'หน้าอาคาร (เสาไฟฟ้าแรงสูง)' },
  { id: 'elec-3', cat: 'electrical', name: 'หม้อแปลง 1', form: 'trafo', hasDetail: true, model: 'ABB Resibloc 1000 kVA 22kV/416V', sn: 'TR-ABB-0721-1', location: 'ลานหม้อแปลง ด้านหลังอาคาร' },
  { id: 'elec-4', cat: 'electrical', name: 'หม้อแปลง 2', form: 'trafo', hasDetail: true, model: 'ABB Resibloc 1000 kVA 22kV/416V', sn: 'TR-ABB-0721-2', location: 'ลานหม้อแปลง ด้านหลังอาคาร' },
```

ระบบไฟฟ้า 4 ตัว: แรงต่ำ MDB (แบบฟอร์ม mdb ไม่มี Detail), แรงสูง (แบบฟอร์ม hv ไม่มี Detail), หม้อแปลง 2 ตัว (แบบฟอร์ม trafo)

**บรรทัด 47**

```ts
]
```

ปิดรายการ

**บรรทัด 49**

```ts
/* ---------- โครงฟอร์ม Inspection Details ของงานไฟฟ้า ---------- */
```

คอมเมนต์หัวกลุ่มแบบฟอร์มตรวจไฟฟ้า

**บรรทัด 50**

```ts
const FORM_TRAFO: InspectionField[] = [
```

เริ่มแบบฟอร์มหม้อแปลง (trafo)

**บรรทัด 51–68**

```ts
  { k: 'tr', label: 'หม้อแปลง', kind: 'status' },
  { k: 'tr_v', label: 'แรงดัน', level: 1, kind: 'text' },
  { k: 'tr_type', label: 'ชนิด', level: 1, kind: 'options', opts: ['Oil Type', 'Dry Type'], other: true },
  { k: 'tr_vg', label: 'Vector Group', level: 1, kind: 'text' },
  { k: 'install', label: 'การติดตั้ง', kind: 'options', opts: ['นั่งร้าน', 'แบบแขวน', 'ลานหม้อแปลง', 'ในห้องหม้อแปลง'], cols: 2 },
  { k: 'prot', label: 'เครื่องป้องกันกระแสเกินด้านไฟเข้าแบบ', kind: 'options', opts: ['ดรอฟเอาท์ฟิวส์คัตเอาท์', 'สวิทช์เกียร์'] },
  { k: 'lv_conn', label: 'การต่อสายแรงต่ำออกจากหม้อแปลง', kind: 'status' },
  { k: 'arrester', label: 'การติดตั้งล่อฟ้าแรงสูง (Lightning Arrest)', kind: 'status' },
  { k: 'dofco', label: 'การติดตั้งดรอฟเอาท์ฟิวส์คัตเอาท์', kind: 'status' },
  { k: 'lvsw', label: 'การติดตั้งสวิตซ์แรงต่ำหรือเบรกเกอร์', kind: 'status' },
  { k: 'gnd_tank', label: 'การประกอบสายดินกับตัวถังหม้อแปลงและล่อฟ้าแรงสูง', kind: 'status' },
  { k: 'gnd_lv', label: 'วัดค่าความต้านทานของสายดินแรงต่ำระบบกราวด์', kind: 'status' },
  { k: 'gnd_hv', label: 'วัดค่าความต้านทานของสายดินแรงสูงระบบกราวด์', kind: 'status' },
  { k: 'ext', label: 'สภาพภายนอกหม้อแปลง', kind: 'header' },
  { k: 'ext_sil', label: 'สารดูดความชื้น', level: 1, kind: 'status' },
  { k: 'ext_bush', label: 'สภาพพูชชิ่ง', level: 1, kind: 'status' },
  { k: 'ext_oil', label: 'การรั่วซึมของน้ำมันหม้อแปลง', level: 1, kind: 'status' },
  { k: 'cons', label: 'การประกอบคอน', kind: 'status' },
```

หัวข้อตรวจหม้อแปลงทีละข้อ — แต่ละบรรทัดคือ 1 หัวข้อ: รหัส (k), ชื่อ (label), ชนิด (kind), ระดับย่อหน้า (level) และตัวเลือก (opts) ถ้ามี
เช่น 53 = ชนิดหม้อแปลง เลือก Oil Type / Dry Type หรืออื่นๆ, 55 = การติดตั้ง 4 แบบ แสดง 2 คอลัมน์, 64 = หัวข้อใหญ่ "สภาพภายนอกหม้อแปลง"

**บรรทัด 69**

```ts
]
```

ปิดแบบฟอร์ม

**บรรทัด 71**

```ts
const FORM_MDB: InspectionField[] = [
```

เริ่มแบบฟอร์มแผงไฟแรงต่ำ (MDB)

**บรรทัด 72–88**

```ts
  { k: 'wiring', label: 'การพาดสาย', kind: 'options', opts: ['Rack', 'Cable Ladder', 'Cable Tray', 'Wire way'], cols: 2 },
  { k: 'wire_cond', label: 'สภาพสาย', level: 1, kind: 'status' },
  { k: 'wire_fix', label: 'ลักษณะและสภาพการจับยึด', level: 1, kind: 'status' },
  { k: 'lv_arr', label: 'การติดตั้งล่อฟ้าแรงต่ำ', kind: 'status' },
  { k: 'gnd_n', label: 'การประกอบสายดินและสายนิวทรัลแรงต่ำ', kind: 'status' },
  { k: 'earth_r', label: 'ความต้านทานของการต่อลงดิน', kind: 'ohm' },
  { k: 'main_h', label: 'อุปกรณ์ตัดตอนและป้องกันหลัก :', kind: 'header' },
  { k: 'floor_sw', label: 'ตู้สวิตซ์แบบติดตั้งบนพื้น', level: 1, kind: 'status', installed: true },
  { k: 'mccb', label: 'เมนเซอร์กิตเบรกเกอร์', level: 1, kind: 'status', installed: true },
  { k: 'mcb', label: 'MCB', level: 1, kind: 'status', installed: true },
  { k: 'fuse', label: 'ฟิวส์', level: 1, kind: 'status', installed: true },
  { k: 'sw_gnd', label: 'สายดินของแผงสวิตช์', level: 1, kind: 'status', installed: true },
  { k: 'ground_rod', label: 'หลักดิน', level: 2, kind: 'status' },
  { k: 'thw', label: 'สายต่อไปยังหลักดิน THW', level: 2, kind: 'status' },
  { k: 'pf_h', label: 'PF Control for T1B1, T2B2', kind: 'header' },
  { k: 'pf_abb', label: 'Power factor control ABB RVS 6', level: 1, kind: 'status', installed: true },
  { k: 'cap_abb', label: 'Capacitor ABB', level: 1, kind: 'status', installed: true },
```

หัวข้อตรวจ MDB — 77 = ค่าความต้านทานดิน (กรอกเป็นโอห์ม), 79-83 และ 87-88 = หัวข้อที่มีช่องติ๊ก "มีอุปกรณ์"

**บรรทัด 89**

```ts
]
```

ปิดแบบฟอร์ม

**บรรทัด 91**

```ts
const FORM_HV: InspectionField[] = [
```

เริ่มแบบฟอร์มไฟแรงสูง (HV)

**บรรทัด 92–106**

```ts
  { k: 'air', label: 'สายอากาศ', kind: 'header' },
  { k: 'pole', label: 'สภาพเสา', level: 1, kind: 'status' },
  { k: 'head', label: 'อุปกรณ์หัวเสา', level: 1, kind: 'status' },
  { k: 'brace', label: 'การประกอบชุดยึดโยง', level: 1, kind: 'status' },
  { k: 'span', label: 'การพาดเสา (สภาพสาย ระยะหย่อนยาน)', level: 1, kind: 'status' },
  { k: 'clear', label: 'ระยะห่างของสายกับอาคาร สิ่งก่อสร้าง หรือต้นไม้', level: 1, kind: 'status' },
  { k: 'arr', label: 'การติดตั้งล่อฟ้า', level: 1, kind: 'status' },
  { k: 'joint', label: 'สภาพของจุดต่อสาย', level: 1, kind: 'status' },
  { k: 'gnd', label: 'การต่อลงดิน', level: 1, kind: 'status' },
  { k: 'hvgnd', label: 'ระบบกราวด์แรงสูง', level: 1, kind: 'status' },
  { k: 'iso_h', label: 'การติดตั้งเครื่องปลดวงจรต้นทาง (ส่วนของผู้ใช้ไฟ)', kind: 'header' },
  { k: 'dofco', label: 'ดรอฟเอาท์ฟิวส์คัตเอาท์', level: 1, kind: 'status', installed: true },
  { k: 'sw', label: 'สวิตซ์ตัดตอน', level: 1, kind: 'status', installed: true },
  { k: 'rmu', label: 'RMU', level: 1, kind: 'status', installed: true },
  { k: 'other', label: 'อื่นๆ', level: 1, kind: 'status', installed: true, otherText: true },
```

หัวข้อตรวจแรงสูง — 106 = "อื่นๆ" มีช่องพิมพ์ระบุชื่ออุปกรณ์

**บรรทัด 107**

```ts
]
```

ปิดแบบฟอร์ม

**บรรทัด 109**

```ts
export const FORMS: Partial<Record<FormType, InspectionField[]>> = { trafo: FORM_TRAFO, mdb: FORM_MDB, hv: FORM_HV }
```

FORMS — จับคู่ชนิดแบบฟอร์มกับรายการหัวข้อ (std ไม่มีแบบฟอร์มตรวจไฟฟ้า)

**บรรทัด 111**

```ts
/* ---------- บัญชีตัวอย่าง (รหัสผ่าน: admin1234 / tech1234 / user1234) ---------- */
```

คอมเมนต์หัวกลุ่มบัญชีตัวอย่าง และรหัสผ่านของแต่ละกลุ่ม

**บรรทัด 112**

```ts
type SeedAccount = Omit<MockAccount, 'id' | 'active' | 'avatar'>
```

SeedAccount = บัญชีตั้งต้นที่ยังไม่มีรหัสบัญชี สถานะใช้งาน และรูป (จะเติมทีหลัง)

**บรรทัด 113**

```ts
const SEED_ACCOUNTS: SeedAccount[] = [
```

เริ่มรายการบัญชีตั้งต้น

**บรรทัด 114**

```ts
  { username: 'admin1', password: 'admin1234', role: 'SUPER_ADMIN', firstName: 'ธนากร', lastName: 'วงศ์สวัสดิ์', empId: 'ADM-001', jobTitle: 'ผู้จัดการระบบอาคาร', company: 'Central Area Dispatching Center' },
```

admin1 — Super Admin

**บรรทัด 115–116**

```ts
  { username: 'admin2', password: 'admin1234', role: 'ADMIN', firstName: 'ปวีณา', lastName: 'จันทร์เพ็ญ', empId: 'ADM-002', jobTitle: 'วิศวกรควบคุมระบบ', company: 'Central Area Dispatching Center' },
  { username: 'admin3', password: 'admin1234', role: 'ADMIN', firstName: 'สมศักดิ์', lastName: 'บุญมี', empId: 'ADM-003', jobTitle: 'เจ้าหน้าที่ควบคุมระบบ', company: 'Central Area Dispatching Center' },
```

admin2, admin3 — Admin

**บรรทัด 118–121**

```ts
  { username: 'tech1', password: 'tech1234', role: 'TECHNICIAN', firstName: 'สมชาย', lastName: 'ใจดี', empId: 'TEC-001', jobTitle: 'วิศวกรบริการ (UPS/Battery)', company: 'ABC Power Service Co., Ltd.' },
  { username: 'tech2', password: 'tech1234', role: 'TECHNICIAN', firstName: 'อนุชา', lastName: 'มั่นคง', empId: 'TEC-002', jobTitle: 'ช่างเทคนิคระบบปรับอากาศ', company: 'Thai Cooling Engineering Co., Ltd.' },
  { username: 'tech3', password: 'tech1234', role: 'TECHNICIAN', firstName: 'วีระพงษ์', lastName: 'แสงทอง', empId: 'TEC-003', jobTitle: 'วิศวกรไฟฟ้ากำลัง', company: 'Siam Electric Solutions Co., Ltd.' },
  { username: 'tech4', password: 'tech1234', role: 'TECHNICIAN', firstName: 'กนกวรรณ', lastName: 'ศรีสุข', empId: 'TEC-004', jobTitle: 'ช่างเทคนิคอาวุโส', company: 'ABC Power Service Co., Ltd.' },
```

tech1–tech4 — Technician (คนละบริษัท)

**บรรทัด 123–126**

```ts
  { username: 'user1', password: 'user1234', role: 'VIEWER', firstName: 'มานะ', lastName: 'ตั้งใจ', empId: 'USR-001', jobTitle: 'เจ้าหน้าที่อาคาร', company: 'Central Area Dispatching Center' },
  { username: 'user2', password: 'user1234', role: 'VIEWER', firstName: 'สุดา', lastName: 'รักงาน', empId: 'USR-002', jobTitle: 'หัวหน้าฝ่ายอาคารสถานที่', company: 'Central Area Dispatching Center' },
  { username: 'user3', password: 'user1234', role: 'VIEWER', firstName: 'ประเสริฐ', lastName: 'พัฒนา', empId: 'USR-003', jobTitle: 'เจ้าหน้าที่ธุรการ', company: 'Central Area Dispatching Center' },
  { username: 'user4', password: 'user1234', role: 'VIEWER', firstName: 'นภัสสร', lastName: 'แก้วมณี', empId: 'USR-004', jobTitle: 'เจ้าหน้าที่ความปลอดภัย', company: 'Central Area Dispatching Center' },
```

user1–user4 — Viewer

**บรรทัด 127**

```ts
]
```

ปิดรายการ

**บรรทัด 129**

```ts
/* ---------- ไฟล์ตัวอย่าง (mocks/assets) ---------- */
```

คอมเมนต์หัวกลุ่มไฟล์ตัวอย่าง

**บรรทัด 130**

```ts
export const SEED_FILES: Record<string, { name: string; mime: string }> = {
```

เริ่มรายการไฟล์ตัวอย่าง (key → ชื่อไฟล์ที่แสดง และชนิดไฟล์)

**บรรทัด 131–138**

```ts
  img_ups: { name: 'UPS front panel.jpg', mime: 'image/jpeg' },
  img_battery: { name: 'Battery bank.jpg', mime: 'image/jpeg' },
  img_chiller: { name: 'Chiller overview.jpg', mime: 'image/jpeg' },
  img_pump: { name: 'Pump and VSD.jpg', mime: 'image/jpeg' },
  img_trafo: { name: 'Transformer.jpg', mime: 'image/jpeg' },
  img_mdb: { name: 'MDB panel.jpg', mime: 'image/jpeg' },
  img_hv: { name: 'HV switchgear.jpg', mime: 'image/jpeg' },
  img_site: { name: 'Site overview.jpg', mime: 'image/jpeg' },
```

รูปตัวอย่าง 8 รูป (UPS, แบตเตอรี่, Chiller, ปั๊ม, หม้อแปลง, MDB, แรงสูง, ภาพรวม)

**บรรทัด 139–141**

```ts
  doc_pdf: { name: 'Inspection report.pdf', mime: 'application/pdf' },
  doc_xlsx: { name: 'Measurement data.xlsx', mime: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' },
  doc_docx: { name: 'Service report.docx', mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' },
```

เอกสารตัวอย่าง 3 ไฟล์ (PDF, Excel, Word)

**บรรทัด 142**

```ts
}
```

ปิดรายการ

**บรรทัด 144**

```ts
/** ลายเซ็นสมมติ (SVG) จากชื่อ — ชื่อเดียวกันได้ลายเซ็นเดิมทุกครั้ง */
```

คอมเมนต์

**บรรทัด 145**

```ts
function sigSvg(name: string) {
```

ฟังก์ชัน sigSvg: สร้างลายเซ็นปลอมเป็นภาพเวกเตอร์จากชื่อ (ชื่อเดียวกันได้ลายเซ็นหน้าตาเดิมทุกครั้ง)

**บรรทัด 146–147**

```ts
  let s = 7
  for (const ch of name) s = (s * 31 + ch.charCodeAt(0)) >>> 0
```

คำนวณตัวเลขตั้งต้นจากตัวอักษรในชื่อ

**บรรทัด 148–151**

```ts
  const r = () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
```

ฟังก์ชันสุ่มเทียม — ได้ลำดับตัวเลขเดิมทุกครั้งถ้าตัวเลขตั้งต้นเดิม

**บรรทัด 152–153**

```ts
  let x = 10
  let d = `M${x} ${45 + r() * 20}`
```

เริ่มเส้นจากซ้ายสุด ความสูงสุ่ม

**บรรทัด 154–158**

```ts
  for (let i = 0; i < 7; i++) {
    const nx = x + 20 + r() * 14
    d += ` C${x + 6} ${6 + r() * 76} ${nx - 6} ${6 + r() * 76} ${nx} ${28 + r() * 36}`
    x = nx
  }
```

ลากเส้นโค้ง 7 ช่วง ไปทางขวาเรื่อย ๆ ด้วยจุดควบคุมสุ่ม (ให้ดูเหมือนลายมือ)

**บรรทัด 159**

```ts
  d += ` L${x + 26} ${52 + r() * 12}`
```

ปิดท้ายด้วยเส้นตรงสั้น ๆ

**บรรทัด 160**

```ts
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='280' height='90' viewBox='0 0 280 90'><path d='${d}' fill='none' stroke='#14325c' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/></svg>`
```

ประกอบเป็นภาพ SVG ขนาด 280×90 สีน้ำเงินเข้ม

**บรรทัด 161**

```ts
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg)
```

แปลงเป็นข้อความรูปแบบ data URL (ใช้เป็นรูปได้ทันที)

**บรรทัด 162**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 164**

```ts
/** ตัวเลือก Service ของแต่ละอุปกรณ์ */
```

คอมเมนต์

**บรรทัด 165**

```ts
export function serviceOptions(id: string) {
```

ฟังก์ชัน serviceOptions: ตัวเลือกบริการตามอุปกรณ์

**บรรทัด 166–174**

```ts
  if (id.startsWith('ups')) return ['Preventive Maintenance (PM)', 'Load test & measurement', 'Annual inspection']
  if (id.startsWith('battery')) return ['Battery inspection', 'Battery discharge test', 'Preventive Maintenance (PM)']
  if (id === 'chiller-1' || id === 'chiller-2') return ['Chiller PM', 'Refrigerant & pressure check', 'Tube cleaning']
  if (id === 'chiller-3' || id === 'chiller-4') return ['Pump & VSD inspection', 'Vibration check', 'Preventive Maintenance (PM)']
  if (id === 'chiller-5') return ['Cooling tower inspection', 'Fan & VSD check', 'Basin cleaning']
  if (id.startsWith('chiller')) return ['FCU cleaning', 'Filter replacement', 'Preventive Maintenance (PM)']
  if (id === 'elec-1') return ['MDB inspection', 'Earth resistance measurement', 'Thermal scan']
  if (id === 'elec-2') return ['HV line inspection', 'Grounding inspection', 'Annual inspection']
  return ['Transformer inspection', 'Oil & bushing check', 'Annual inspection']
```

แต่ละบรรทัดคือชุดตัวเลือกของกลุ่มอุปกรณ์: UPS / Battery / Chiller / ปั๊ม / Cooling tower / FCU / MDB / แรงสูง / หม้อแปลง (บรรทัดสุดท้ายคือค่าที่เหลือ)

**บรรทัด 175**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 177**

```ts
function description(id: string) {
```

ฟังก์ชัน description: ข้อความรายละเอียดงานตัวอย่างตามอุปกรณ์

**บรรทัด 178–186**

```ts
  if (id.startsWith('ups')) return 'ตรวจสอบสภาพทั่วไปของ UPS ทำความสะอาดพัดลมและช่องระบายอากาศ ตรวจวัดแรงดัน Input/Output และเปอร์เซ็นต์โหลด บันทึกค่าลงรายงาน'
  if (id.startsWith('battery')) return 'ตรวจวัดแรงดันและความต้านทานภายในของแบตเตอรี่แต่ละลูก ตรวจสอบขั้วและการขันแน่น ตรวจดูสภาพบวมหรือรั่วซึม'
  if (id === 'chiller-1' || id === 'chiller-2') return 'ตรวจเช็คแรงดันน้ำยา อุณหภูมิน้ำเข้า-ออก กระแสมอเตอร์ และเสียงผิดปกติ ทำความสะอาดสเตรนเนอร์'
  if (id === 'chiller-3' || id === 'chiller-4') return 'ตรวจสอบซีลปั๊ม แรงสั่นสะเทือน ตรวจพารามิเตอร์ VSD และกระแสมอเตอร์ขณะใช้งาน'
  if (id === 'chiller-5') return 'ตรวจสภาพฟิลเลอร์ ใบพัดลม สายพานและระบบเติมน้ำ ตรวจพารามิเตอร์ VSD'
  if (id.startsWith('chiller')) return 'ทำความสะอาดแผ่นกรองอากาศและคอยล์ ตรวจถาดน้ำทิ้งและวาล์วน้ำเย็น'
  if (id === 'elec-1') return 'ตรวจสอบตู้ MDB วัดความต้านทานสายดิน ตรวจจุดต่อสายและอุปกรณ์ตัดตอนป้องกันหลัก'
  if (id === 'elec-2') return 'ตรวจสอบระบบสายอากาศแรงสูง เสา อุปกรณ์หัวเสา ระยะห่างของสาย และระบบกราวด์'
  return 'ตรวจสอบสภาพภายนอกหม้อแปลง น้ำมัน สารดูดความชื้น บุชชิ่ง และวัดความต้านทานสายดิน'
```

ข้อความของแต่ละกลุ่มอุปกรณ์ (เรียงแบบเดียวกับ serviceOptions)

**บรรทัด 187**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 189**

```ts
function images(id: string) {
```

ฟังก์ชัน images: รูปตัวอย่างที่แนบให้ Request ของแต่ละกลุ่มอุปกรณ์

**บรรทัด 190–196**

```ts
  if (id.startsWith('ups')) return ['img_ups', 'img_site', 'img_ups']
  if (id.startsWith('battery')) return ['img_battery', 'img_site', 'img_battery']
  if (id === 'chiller-3' || id === 'chiller-4') return ['img_pump', 'img_chiller', 'img_site']
  if (id.startsWith('chiller')) return ['img_chiller', 'img_site', 'img_pump']
  if (id === 'elec-1') return ['img_mdb', 'img_site', 'img_mdb']
  if (id === 'elec-2') return ['img_hv', 'img_site', 'img_hv']
  return ['img_trafo', 'img_site', 'img_hv']
```

รายการ key ของรูปตามกลุ่ม

**บรรทัด 197**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 199**

```ts
/** ช่างประจำอุปกรณ์ */
```

คอมเมนต์

**บรรทัด 200**

```ts
function techOf(id: string) {
```

ฟังก์ชัน techOf: ช่างประจำอุปกรณ์

**บรรทัด 201**

```ts
  if (id.startsWith('ups')) return id === 'ups-1' ? 'tech1' : 'tech4'
```

UPS-1 → tech1, UPS อื่น → tech4

**บรรทัด 202**

```ts
  if (id.startsWith('battery')) return ['battery-1', 'battery-3'].includes(id) ? 'tech1' : 'tech4'
```

Battery 1 และ 3 → tech1, ตัวอื่น → tech4

**บรรทัด 203**

```ts
  return id.startsWith('chiller') ? 'tech2' : 'tech3'
```

หมวด Chiller → tech2, ระบบไฟฟ้า → tech3

**บรรทัด 204**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 206**

```ts
/** แผนวันตรวจ: [deviceId, เลื่อนเดือน (-1 / 0 / +1), วันที่] */
```

คอมเมนต์: รูปแบบของแผนวันตรวจ

**บรรทัด 207**

```ts
const SEED_PLAN: [string, number, number][] = [
```

เริ่มรายการแผน SEED_PLAN — แต่ละรายการ = [อุปกรณ์, เดือน (-1 = เดือนที่แล้ว, 0 = เดือนนี้, 1 = เดือนหน้า), วันที่]

**บรรทัด 208–211**

```ts
  // เดือนที่แล้ว
  ['ups-1', -1, 3], ['battery-1', -1, 3], ['battery-2', -1, 10], ['battery-3', -1, 17], ['ups-2', -1, 18], ['battery-4', -1, 24],
  ['chiller-5', -1, 5], ['chiller-1', -1, 8], ['elec-1', -1, 9], ['chiller-6', -1, 12], ['chiller-7', -1, 12], ['chiller-2', -1, 15],
  ['elec-2', -1, 16], ['chiller-3', -1, 22], ['chiller-4', -1, 22], ['elec-3', -1, 23], ['elec-4', -1, 23],
```

งานของเดือนที่แล้ว

**บรรทัด 212–216**

```ts
  // เดือนปัจจุบัน
  ['ups-1', 0, 4], ['battery-1', 0, 4], ['ups-2', 0, 5], ['battery-2', 0, 5], ['battery-3', 0, 7],
  ['ups-1', 0, 9], ['battery-4', 0, 9], ['ups-2', 0, 11], ['battery-1', 0, 11], ['ups-2', 0, 20], ['battery-3', 0, 20],
  ['elec-3', 0, 6], ['elec-1', 0, 12], ['chiller-1', 0, 13], ['chiller-2', 0, 14], ['chiller-3', 0, 17], ['elec-4', 0, 18],
  ['chiller-4', 0, 22], ['elec-2', 0, 24], ['chiller-5', 0, 25], ['elec-3', 0, 26], ['chiller-6', 0, 27], ['chiller-7', 0, 28],
```

งานของเดือนปัจจุบัน

**บรรทัด 217–220**

```ts
  // เดือนหน้า
  ['ups-1', 1, 2], ['battery-1', 1, 2], ['battery-2', 1, 9], ['battery-3', 1, 16], ['ups-2', 1, 16], ['battery-4', 1, 23],
  ['chiller-1', 1, 6], ['elec-1', 1, 8], ['chiller-6', 1, 10], ['chiller-7', 1, 10], ['chiller-2', 1, 13], ['elec-2', 1, 15],
  ['chiller-3', 1, 20], ['chiller-4', 1, 20], ['elec-3', 1, 22], ['elec-4', 1, 22], ['chiller-5', 1, 27],
```

งานของเดือนหน้า

**บรรทัด 221**

```ts
]
```

ปิดรายการ

**บรรทัด 222**

```ts
// รายการที่ user1 / admin1 เป็นผู้แจ้ง (ให้หน้า My Request มีข้อมูล)
```

คอมเมนต์

**บรรทัด 223**

```ts
const USER1_REQUESTS = new Set(['ups-1|0|9', 'battery-1|0|11', 'ups-2|0|20'])
```

งานที่ user1 เป็นผู้แจ้ง (ให้หน้า My Request ของ user1 มีข้อมูล)

**บรรทัด 224**

```ts
const ADMIN1_REQUESTS = new Set(['chiller-1|0|13', 'elec-3|0|26', 'chiller-6|1|10'])
```

งานที่ admin1 เป็นผู้แจ้ง

**บรรทัด 226**

```ts
const emptySig = () => ({ company: '', name: '', signature: '', date: '' })
```

ฟังก์ชันย่อสร้างช่องผู้ลงนามว่าง

**บรรทัด 228**

```ts
/** ผลตรวจฟอร์มไฟฟ้าสมมติ: ส่วนใหญ่ "ปกติ" มี "ต้องปรับปรุง" บางข้อ */
```

คอมเมนต์

**บรรทัด 229**

```ts
function seedInspection(form: InspectionField[], done: boolean, rnd: () => number) {
```

ฟังก์ชัน seedInspection: สร้างผลตรวจไฟฟ้าตัวอย่าง (done = งานเสร็จแล้วไหม, rnd = ตัวสุ่ม)

**บรรทัด 230**

```ts
  const out: Record<string, InspectionValue> = {}
```

เตรียมผลลัพธ์

**บรรทัด 231**

```ts
  for (const row of form) {
```

วนทุกหัวข้อในแบบฟอร์ม

**บรรทัด 232**

```ts
    if (row.kind === 'header') continue
```

หัวข้อใหญ่ข้ามไป (ไม่มีค่า)

**บรรทัด 233**

```ts
    const v: InspectionValue = {}
```

เตรียมค่าของหัวข้อ

**บรรทัด 234**

```ts
    if (row.kind === 'status' || row.kind === 'ohm') v.status = done ? (rnd() < 0.12 ? 'ต้องปรับปรุง' : 'ปกติ') : ''
```

ชนิดติ๊กสถานะ/โอห์ม: ถ้าเสร็จแล้ว สุ่ม 12% เป็น "ต้องปรับปรุง" ที่เหลือ "ปกติ" / ยังไม่เสร็จ เว้นว่าง

**บรรทัด 235**

```ts
    if (row.kind === 'text') v.text = done ? (row.k === 'tr_v' ? '22 kV / 416 V' : 'Dyn11') : ''
```

ชนิดข้อความ: แรงดันใส่ "22 kV / 416 V" ช่องอื่นใส่ "Dyn11"

**บรรทัด 236**

```ts
    if (row.kind === 'ohm') v.text = done ? (2 + Math.round(rnd() * 30) / 10).toString() : ''
```

ชนิดโอห์ม: สุ่มค่า 2.0–5.0

**บรรทัด 237**

```ts
    if (row.kind === 'options') v.checked = done && row.opts ? [row.opts[Math.floor(rnd() * row.opts.length)]] : []
```

ชนิดตัวเลือก: สุ่มติ๊ก 1 ตัวเลือก

**บรรทัด 238**

```ts
    if (row.installed) v.installed = done ? rnd() < 0.85 : false
```

มีช่อง "มีอุปกรณ์": สุ่ม 85% ติ๊ก

**บรรทัด 239**

```ts
    if (row.other) v.otherText = ''
```

มีช่อง "อื่นๆ": เว้นว่าง

**บรรทัด 240**

```ts
    out[row.k] = v
```

เก็บค่าของหัวข้อนี้

**บรรทัด 241–243**

```ts
  }
  return out
}
```

ปิดการวน ส่งผลกลับ และปิดฟังก์ชัน

**บรรทัด 245**

```ts
/** สร้างฐานข้อมูลจำลองชุดแรก (วันที่อิงจากเดือนปัจจุบัน) */
```

คอมเมนต์

**บรรทัด 246**

```ts
export function buildSeed(): MockDb {
```

ฟังก์ชัน buildSeed — สร้างฐานข้อมูลจำลองชุดแรก

**บรรทัด 247**

```ts
  const now = new Date()
```

วันนี้

**บรรทัด 248**

```ts
  const Y = now.getFullYear()
```

ปีปัจจุบัน

**บรรทัด 249**

```ts
  const M = now.getMonth()
```

เดือนปัจจุบัน (นับจาก 0)

**บรรทัด 250**

```ts
  const today = ymd(now)
```

วันนี้ในรูป ปี-เดือน-วัน

**บรรทัด 251–256**

```ts
  const dateOf = (off: number, day: number) => {
    const first = new Date(Y, M + off, 1)
    const last = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate()
    first.setDate(Math.min(day, last))
    return ymd(first)
  }
```

ฟังก์ชันย่อ dateOf: วันที่ของ "เดือนที่เลื่อนไป + วันที่" — ถ้าเดือนนั้นไม่มีวันที่นั้น (เช่น 31 ก.พ.) ใช้วันสุดท้ายของเดือน

**บรรทัด 257–261**

```ts
  let seed = 12345
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0
    return seed / 4294967296
  }
```

ตัวสุ่มเทียมที่ได้ผลเดิมทุกครั้ง (ข้อมูลตัวอย่างจึงเหมือนกันทุกเครื่อง)

**บรรทัด 262**

```ts
  const pick = <T,>(arr: T[]) => arr[Math.floor(rnd() * arr.length)]
```

ฟังก์ชันย่อ pick: สุ่มเลือก 1 อย่างจากรายการ

**บรรทัด 264**

```ts
  const accounts: MockAccount[] = SEED_ACCOUNTS.map((a, i) => ({ id: 'A' + String(i + 1).padStart(3, '0'), active: true, avatar: '', ...a }))
```

สร้างบัญชีจริงจากบัญชีตั้งต้น: ออกรหัส A001, A002, ... ใช้งานได้ ไม่มีรูป

**บรรทัด 265**

```ts
  const acc = (u: string) => accounts.find((a) => a.username === u)!
```

ฟังก์ชันย่อ acc: หาบัญชีตาม username

**บรรทัด 266–267**

```ts
  const devices: MockDb['devices'] = {}
  DEVICES.forEach((d) => (devices[d.id] = { model: d.model, sn: d.sn, location: d.location }))
```

เก็บค่าเริ่มต้นของ Model / S/N / ตำแหน่ง ของทุกอุปกรณ์

**บรรทัด 269–270**

```ts
  let attSeq = 1
  const attId = () => 'S' + attSeq++
```

ตัวนับและฟังก์ชันออกรหัสไฟล์ตัวอย่าง (S1, S2, ...)

**บรรทัด 271–278**

```ts
  const seedAtt = (key: string, size: number, name?: string): MockAttachment => ({
    id: attId(),
    name: name ?? SEED_FILES[key].name,
    mime: SEED_FILES[key].mime,
    size,
    src: 'seed',
    key,
  })
```

ฟังก์ชันย่อ seedAtt: สร้างข้อมูลไฟล์แนบตัวอย่าง จาก key ขนาด และชื่อ (ไม่ระบุชื่อใช้ชื่อตั้งต้น)

**บรรทัด 280**

```ts
  const records: MockRecord[] = SEED_PLAN.map(([devId, off, day], idx) => {
```

สร้าง Request จากแผนทีละรายการ

**บรรทัด 281**

```ts
    const dev = DEVICES.find((d) => d.id === devId)!
```

อุปกรณ์ของงานนี้

**บรรทัด 282**

```ts
    const date = dateOf(off, day)
```

วันที่ของงานนี้

**บรรทัด 283**

```ts
    const recent = date < today && date >= dateOf(0, now.getDate() - 7) // ผ่านมาไม่เกิน 7 วัน
```

งานนี้วันที่อยู่ในช่วง 7 วันที่ผ่านมาไหม

**บรรทัด 284**

```ts
    // งานที่เพิ่งผ่านมาบางส่วน = ช่างส่งแล้ว รอ Admin ยืนยัน (ให้เห็นตัวอย่างสถานะ รอการยืนยัน)
```

คอมเมนต์: งานที่เพิ่งผ่านมาบางส่วนให้เป็น รอการยืนยัน (ไว้ดูตัวอย่างสถานะนี้)

**บรรทัด 285–286**

```ts
    const status: MaintenanceRecord['status'] =
      recent && idx % 2 === 0 ? 'รอการยืนยัน' : date < today ? 'เสร็จสิ้น' : date === today ? 'กำลังดำเนินการ' : 'รอดำเนินการ'
```

สถานะ: งานใน 7 วันที่ผ่านมาที่ลำดับเป็นเลขคู่ = รอการยืนยัน / ก่อนวันนี้ = เสร็จสิ้น / วันนี้ = กำลังดำเนินการ / หลังวันนี้ = รอดำเนินการ

**บรรทัด 287**

```ts
    const done = status === 'เสร็จสิ้น' || status === 'รอการยืนยัน'
```

งานถือว่าทำเสร็จแล้ว (มีลายเซ็นและรูป) ถ้าเป็น เสร็จสิ้น หรือ รอการยืนยัน

**บรรทัด 288**

```ts
    const tech = acc(techOf(devId))
```

ช่างประจำอุปกรณ์

**บรรทัด 289**

```ts
    const cust = acc(['user2', 'user3', 'user4', 'user1'][idx % 4])
```

ลูกค้าผู้ลงนาม (หมุนเวียนจาก user2, user3, user4, user1)

**บรรทัด 290**

```ts
    const key = `${devId}|${off}|${day}`
```

รหัสอ้างอิงของรายการแผน

**บรรทัด 291**

```ts
    const reqBy = USER1_REQUESTS.has(key) ? 'user1' : ADMIN1_REQUESTS.has(key) ? 'admin1' : pick(['user2', 'user3', 'user4', 'admin2', 'user2'])
```

ผู้แจ้ง: ถ้าอยู่ในชุดของ user1 หรือ admin1 ใช้คนนั้น ไม่งั้นสุ่ม

**บรรทัด 292**

```ts
    const rec: MockRecord = {
```

เริ่มสร้าง Request

**บรรทัด 293**

```ts
      id: 'R' + String(idx + 1).padStart(4, '0'),
```

รหัส R0001, R0002, ...

**บรรทัด 294–296**

```ts
      deviceId: devId,
      date,
      status,
```

อุปกรณ์ วันที่ สถานะ

**บรรทัด 297**

```ts
      service: pick(serviceOptions(devId)),
```

บริการ — สุ่มจากตัวเลือกของอุปกรณ์

**บรรทัด 298**

```ts
      description: description(devId),
```

รายละเอียดตามกลุ่มอุปกรณ์

**บรรทัด 299**

```ts
      location: dev.location,
```

ตำแหน่งของอุปกรณ์

**บรรทัด 300–301**

```ts
      servicePerson: emptySig(),
      customer: emptySig(),
```

ผู้ลงนามว่างไว้ก่อน

**บรรทัด 302**

```ts
      inspection: {},
```

ผลตรวจว่าง

**บรรทัด 303–304**

```ts
      images: [],
      files: [],
```

ยังไม่มีไฟล์แนบ

**บรรทัด 305**

```ts
      createdBy: reqBy,
```

ผู้แจ้ง

**บรรทัด 306**

```ts
      createdAt: Date.now() - (SEED_PLAN.length - idx) * 3600e3,
```

เวลาที่สร้าง (ไล่ย้อนหลังทีละชั่วโมง)

**บรรทัด 307**

```ts
      // ตั้งยืนยันอัตโนมัติไว้บางรายการ (3 วัน) ที่เหลือ Admin ต้องยืนยันเอง
```

คอมเมนต์: ตั้งยืนยันอัตโนมัติไว้บางรายการ (3 วัน) ที่เหลือ Admin ต้องยืนยันเอง

**บรรทัด 308**

```ts
      autoConfirmHours: idx % 3 === 0 ? 72 : null,
```

ยืนยันอัตโนมัติ 72 ชั่วโมง (3 วัน) ทุกงานลำดับที่ 3, 6, 9 ... ที่เหลือไม่ตั้ง

**บรรทัด 309**

```ts
      submittedAt: status === 'รอการยืนยัน' ? Date.now() - 3600e3 : null,
```

ถ้า รอการยืนยัน ตั้งเวลาส่งงานเป็น 1 ชั่วโมงก่อน

**บรรทัด 310**

```ts
      confirmedBy: status === 'เสร็จสิ้น' ? 'admin1' : null,
```

ถ้า เสร็จสิ้น ผู้ยืนยันคือ admin1

**บรรทัด 311**

```ts
      confirmedAt: status === 'เสร็จสิ้น' ? new Date(date).getTime() : null,
```

ถ้า เสร็จสิ้น เวลาที่ยืนยันคือวันที่ของงาน

**บรรทัด 312**

```ts
    }
```

ปิดข้อมูล

**บรรทัด 313–315**

```ts
    if (status !== 'รอดำเนินการ') {
      rec.servicePerson = { company: tech.company, name: `${tech.firstName} ${tech.lastName}`, signature: done ? sigSvg(tech.firstName) : '', date: done ? date : '' }
    }
```

ถ้างานเริ่มแล้ว ใส่ผู้ลงนามฝั่งช่าง (ลายเซ็นและวันที่เฉพาะงานที่เสร็จแล้ว)

**บรรทัด 316**

```ts
    if (done) {
```

ถ้างานเสร็จแล้ว...

**บรรทัด 317**

```ts
      rec.customer = { company: cust.company, name: `${cust.firstName} ${cust.lastName}`, signature: sigSvg(cust.firstName + 'x'), date }
```

ใส่ผู้ลงนามฝั่งลูกค้าพร้อมลายเซ็น

**บรรทัด 318–320**

```ts
      images(devId)
        .slice(0, 2 + (idx % 2))
        .forEach((k, n) => rec.images.push(seedAtt(k, [2516582, 1887437, 3250585][n % 3], n === 0 ? undefined : SEED_FILES[k].name.replace('.jpg', ` (${n + 1}).jpg`))))
```

แนบรูป 2–3 รูปตามกลุ่มอุปกรณ์ (รูปที่ซ้ำเติม (2), (3) ในชื่อ)

**บรรทัด 321–322**

```ts
      const docs = ['doc_pdf', 'doc_xlsx', 'doc_docx']
      docs.slice(0, 1 + (idx % 3)).forEach((k) => rec.files.push(seedAtt(k, [2516582, 866304, 1258291][docs.indexOf(k)])))
```

แนบเอกสาร 1–3 ไฟล์

**บรรทัด 323–325**

```ts
    } else if (status === 'กำลังดำเนินการ') {
      rec.images.push(seedAtt(images(devId)[0], 2097152))
    }
```

ถ้ากำลังดำเนินการ แนบรูป 1 รูป

**บรรทัด 326**

```ts
    const form = FORMS[dev.form]
```

แบบฟอร์มตรวจของอุปกรณ์นี้ (ถ้ามี)

**บรรทัด 327**

```ts
    if (form && status !== 'รอดำเนินการ') rec.inspection = seedInspection(form, done, rnd)
```

ถ้ามีแบบฟอร์มและงานเริ่มแล้ว สร้างผลตรวจตัวอย่าง

**บรรทัด 328**

```ts
    return rec
```

ส่ง Request กลับ

**บรรทัด 329**

```ts
  })
```

ปิดการสร้างรายการ

**บรรทัด 331**

```ts
  return { version: 1, accounts, devices, records, seq: { rec: records.length + 1, acc: accounts.length + 1 } }
```

ส่งฐานข้อมูลจำลองทั้งก้อน: รุ่น 1, บัญชี, ค่าอุปกรณ์, Request, และตัวนับรหัสถัดไป

**บรรทัด 332**

```ts
}
```

ปิดฟังก์ชัน
