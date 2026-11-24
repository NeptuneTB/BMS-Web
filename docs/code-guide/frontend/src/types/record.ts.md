# `frontend/src/types/record.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/types/`](README.md) · ไฟล์จริง: [`frontend/src/types/record.ts`](../../../../../frontend/src/types/record.ts)

## ไฟล์นี้ทำอะไร

นิยาม Request / งานตรวจ 1 รายการ (ตาม mockup) และสถานะงานภาษาไทย

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/types/attachment.ts`](attachment.ts.md)
- [`frontend/src/types/device.ts`](device.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/api/inspections.api.ts`](../api/inspections.api.ts.md)
- [`frontend/src/components/calendar/CalendarModal.tsx`](../components/calendar/CalendarModal.tsx.md)
- [`frontend/src/components/calendar/DayPopup.tsx`](../components/calendar/DayPopup.tsx.md)
- [`frontend/src/components/detail/DetailHeader.tsx`](../components/detail/DetailHeader.tsx.md)
- [`frontend/src/components/detail/DetailPanel.tsx`](../components/detail/DetailPanel.tsx.md)
- [`frontend/src/components/detail/MoreMenu.tsx`](../components/detail/MoreMenu.tsx.md)
- [`frontend/src/components/detail/sections/PersonSection.tsx`](../components/detail/sections/PersonSection.tsx.md)
- [`frontend/src/components/detail/sections/ReportSection.tsx`](../components/detail/sections/ReportSection.tsx.md)
- [`frontend/src/components/detail/sections/RequestSection.tsx`](../components/detail/sections/RequestSection.tsx.md)
- [`frontend/src/components/ui/StatusBadge.tsx`](../components/ui/StatusBadge.tsx.md)
- [`frontend/src/constants/status.ts`](../constants/status.ts.md)
- [`frontend/src/mocks/handlers.ts`](../mocks/handlers.ts.md)
- [`frontend/src/mocks/seed.ts`](../mocks/seed.ts.md)
- [`frontend/src/types/notification.ts`](notification.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import type { Attachment } from './attachment'
```

ดึงนิยามไฟล์แนบ

**บรรทัด 2**

```ts
import type { Device, InspectionValue } from './device'
```

ดึงนิยามอุปกรณ์ และค่าที่กรอกในแบบฟอร์ม

**บรรทัด 4**

```ts
export type RecordStatus =
```

เริ่มนิยามสถานะงาน (ภาษาไทย คอมเมนต์คือรหัสอังกฤษ)

**บรรทัด 5**

```ts
  | 'รอดำเนินการ'    // PENDING
```

รอดำเนินการ

**บรรทัด 6**

```ts
  | 'กำลังดำเนินการ' // IN_PROGRESS
```

กำลังดำเนินการ

**บรรทัด 7**

```ts
  | 'รอการยืนยัน'    // PENDING_CONFIRMATION (ช่างส่งงานแล้ว รอ Admin ยืนยัน)
```

รอการยืนยัน — ช่างส่งงานแล้ว รอ Admin ยืนยัน

**บรรทัด 8**

```ts
  | 'เสร็จสิ้น'      // COMPLETED
```

เสร็จสิ้น

**บรรทัด 9**

```ts
  | 'ยกเลิก'         // CANCELLED
```

ยกเลิก

**บรรทัด 11**

```ts
/** ผู้ลงนาม */
```

คอมเมนต์

**บรรทัด 12**

```ts
export interface SignatureBlock {
```

เริ่มนิยามผู้ลงนาม (ใช้ทั้งฝั่งช่างและฝั่งลูกค้า)

**บรรทัด 13**

```ts
  company: string
```

บริษัท

**บรรทัด 14**

```ts
  name: string
```

ชื่อ

**บรรทัด 15–16**

```ts
  /** data URL ของรูปลายเซ็น ('' = ยังไม่เซ็น) */
  signature: string
```

รูปลายเซ็น (เก็บเป็นข้อความรูปแบบ data URL; ว่าง = ยังไม่เซ็น)

**บรรทัด 17–18**

```ts
  /** YYYY-MM-DD */
  date: string
```

วันที่ลงนาม รูปแบบ ปี-เดือน-วัน

**บรรทัด 19**

```ts
}
```

ปิดนิยาม

**บรรทัด 21**

```ts
/** รายการ Request / งานตรวจสอบ */
```

คอมเมนต์

**บรรทัด 22**

```ts
export interface MaintenanceRecord {
```

เริ่มนิยาม Request 1 รายการ

**บรรทัด 23**

```ts
  id: string
```

รหัสรายการ

**บรรทัด 24**

```ts
  deviceId: string
```

รหัสอุปกรณ์ที่งานนี้เกี่ยวข้อง

**บรรทัด 25–26**

```ts
  /** YYYY-MM-DD */
  date: string
```

วันที่ของงาน (ปี-เดือน-วัน)

**บรรทัด 27**

```ts
  status: RecordStatus
```

สถานะงาน

**บรรทัด 28**

```ts
  service: string
```

บริการ (เช่น PM, ซ่อม)

**บรรทัด 29**

```ts
  description: string
```

รายละเอียดงาน

**บรรทัด 30**

```ts
  location: string
```

ตำแหน่ง (ข้อความ)

**บรรทัด 31**

```ts
  servicePerson: SignatureBlock
```

ผู้ลงนามฝั่งช่าง (Service Person)

**บรรทัด 32**

```ts
  customer: SignatureBlock
```

ผู้ลงนามฝั่งลูกค้า (Customer)

**บรรทัด 33**

```ts
  inspection: Record<string, InspectionValue>
```

ค่าที่กรอกในแบบฟอร์มตรวจ — จับคู่ "รหัสหัวข้อ → ค่าที่กรอก"

**บรรทัด 34**

```ts
  images: Attachment[]
```

รูปภาพที่แนบ

**บรรทัด 35**

```ts
  files: Attachment[]
```

เอกสารที่แนบ

**บรรทัด 36**

```ts
  createdBy: string
```

ผู้สร้างรายการ

**บรรทัด 37**

```ts
  createdAt: number
```

เวลาที่สร้าง (เก็บเป็นตัวเลขมิลลิวินาที)

**บรรทัด 38–39**

```ts
  /** ยืนยันอัตโนมัติเมื่อส่งงานแล้วผ่านไปกี่ชั่วโมง (null / ไม่มี = ต้องให้ Admin ยืนยันเอง) — กำหนดตอนสร้าง Request */
  autoConfirmHours?: number | null
```

ยืนยันอัตโนมัติเมื่อส่งงานแล้วผ่านไปกี่ชั่วโมง (null หรือไม่มี = Admin ต้องยืนยันเอง) — กำหนดตอนสร้าง Request

**บรรทัด 40–41**

```ts
  /** เวลาที่ช่างส่งงาน (เปลี่ยนเป็น รอการยืนยัน) — ใช้นับเวลายืนยันอัตโนมัติ */
  submittedAt?: number | null
```

เวลาที่ช่างส่งงาน (เปลี่ยนเป็น รอการยืนยัน) — ใช้นับเวลายืนยันอัตโนมัติ

**บรรทัด 42–43**

```ts
  /** ผู้ยืนยัน (username) — 'auto' = ระบบยืนยันอัตโนมัติ */
  confirmedBy?: string | null
```

ผู้ยืนยัน (username) — 'auto' = ระบบยืนยันอัตโนมัติ

**บรรทัด 44**

```ts
  confirmedAt?: number | null
```

เวลาที่ยืนยัน

**บรรทัด 45**

```ts
}
```

ปิดนิยาม

**บรรทัด 47**

```ts
/** รายการแบบย่อ + อุปกรณ์ (ใช้ใน Home / My Request / ปฏิทิน) */
```

คอมเมนต์

**บรรทัด 48**

```ts
export interface RecordSummary {
```

เริ่มนิยาม Request แบบย่อ (ใช้ในตาราง Home / My Request / ปฏิทิน ที่ไม่ต้องการข้อมูลทั้งหมด)

**บรรทัด 49–54**

```ts
  id: string
  date: string
  status: RecordStatus
  service: string
  location: string
  device: Device
```

รหัส วันที่ สถานะ บริการ ตำแหน่ง และข้อมูลอุปกรณ์

**บรรทัด 55**

```ts
}
```

ปิดนิยาม

**บรรทัด 57**

```ts
/** ส่วนที่แก้ไขได้ในแผงรายละเอียด */
```

คอมเมนต์

**บรรทัด 58**

```ts
export type RecordSection = 'request' | 'inspection' | 'service' | 'customer'
```

ชื่อส่วนที่แก้ไขได้ในแผงรายละเอียด: request, inspection (แบบฟอร์มตรวจ), service (ผู้ลงนามฝั่งช่าง), customer (ผู้ลงนามฝั่งลูกค้า)
