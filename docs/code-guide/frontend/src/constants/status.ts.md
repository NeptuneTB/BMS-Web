# `frontend/src/constants/status.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/constants/`](README.md) · ไฟล์จริง: [`frontend/src/constants/status.ts`](../../../../../frontend/src/constants/status.ts)

## ไฟล์นี้ทำอะไร

รายชื่อสถานะงาน สีของป้ายสถานะ สถานะที่เฉพาะ Admin ตั้งได้ และตัวช่วยเรื่องเวลายืนยันอัตโนมัติ

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/types/record.ts`](../types/record.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/sections/RequestSection.tsx`](../components/detail/sections/RequestSection.tsx.md)
- [`frontend/src/components/ui/StatusBadge.tsx`](../components/ui/StatusBadge.tsx.md)
- [`frontend/src/pages/my-request/AddRequestForm.tsx`](../pages/my-request/AddRequestForm.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import type { RecordStatus } from '../types/record'
```

ดึงนิยามสถานะงาน

**บรรทัด 3**

```ts
/** สถานะงานทั้งหมด */
```

คอมเมนต์

**บรรทัด 4**

```ts
export const STATUSES: RecordStatus[] = ['รอดำเนินการ', 'กำลังดำเนินการ', 'รอการยืนยัน', 'เสร็จสิ้น', 'ยกเลิก']
```

STATUSES — รายการสถานะเรียงตามลำดับ (รวม รอการยืนยัน) ใช้เป็นตัวเลือกในช่อง Work Status

**บรรทัด 6**

```ts
/** สถานะที่เฉพาะ Admin / Super Admin ตั้งได้ (ช่างต้องส่งเป็น รอการยืนยัน ก่อน) */
```

คอมเมนต์

**บรรทัด 7**

```ts
export const ADMIN_ONLY_STATUSES: RecordStatus[] = ['เสร็จสิ้น']
```

ADMIN_ONLY_STATUSES — สถานะที่เฉพาะ Admin / Super Admin ตั้งได้: เสร็จสิ้น (ช่างต้องส่งเป็น รอการยืนยัน ก่อน)

**บรรทัด 9**

```ts
/** class ของป้ายสถานะ */
```

คอมเมนต์

**บรรทัด 10**

```ts
export const STATUS_CLASS: Record<RecordStatus, string> = {
```

STATUS_CLASS — จับคู่สถานะกับชื่อ class ใน CSS ซึ่งกำหนดสีของป้าย

**บรรทัด 11**

```ts
  รอดำเนินการ: 'st-pending',
```

รอดำเนินการ → st-pending

**บรรทัด 12**

```ts
  กำลังดำเนินการ: 'st-progress',
```

กำลังดำเนินการ → st-progress

**บรรทัด 13**

```ts
  รอการยืนยัน: 'st-review',
```

รอการยืนยัน → st-review (ป้ายสีม่วงอ่อน)

**บรรทัด 14**

```ts
  เสร็จสิ้น: 'st-done',
```

เสร็จสิ้น → st-done

**บรรทัด 15**

```ts
  ยกเลิก: 'st-cancel',
```

ยกเลิก → st-cancel

**บรรทัด 16**

```ts
}
```

ปิดรายการ

**บรรทัด 18**

```ts
/** ตัวเลือกเวลายืนยันอัตโนมัติ (หน่วยที่ผู้ใช้เลือกได้ — เก็บจริงเป็นชั่วโมง) */
```

คอมเมนต์

**บรรทัด 19–22**

```ts
export const AUTO_CONFIRM_UNITS = [
  { key: 'hour', label: 'ชั่วโมง', hours: 1 },
  { key: 'day', label: 'วัน', hours: 24 },
] as const
```

AUTO_CONFIRM_UNITS — หน่วยเวลายืนยันอัตโนมัติที่ผู้ใช้เลือกได้: ชั่วโมง (1 ชั่วโมง) และ วัน (24 ชั่วโมง) — เก็บจริงเป็นจำนวนชั่วโมงเสมอ

**บรรทัด 24**

```ts
/** ข้อความแสดงระยะเวลายืนยันอัตโนมัติ เช่น "3 วัน" / "12 ชั่วโมง" */
```

คอมเมนต์

**บรรทัด 25**

```ts
export function autoConfirmLabel(hours?: number | null) {
```

ฟังก์ชัน autoConfirmLabel รับจำนวนชั่วโมง — คืนข้อความสำหรับแสดงผล

**บรรทัด 26**

```ts
  if (!hours) return 'ไม่ยืนยันอัตโนมัติ (Admin ต้องยืนยันเอง)'
```

ไม่มีค่า → "ไม่ยืนยันอัตโนมัติ (Admin ต้องยืนยันเอง)"

**บรรทัด 27**

```ts
  return hours % 24 === 0 ? `ยืนยันอัตโนมัติหลังส่งงาน ${hours / 24} วัน` : `ยืนยันอัตโนมัติหลังส่งงาน ${hours} ชั่วโมง`
```

ถ้าหาร 24 ลงตัวแสดงเป็นวัน (เช่น 72 → 3 วัน) ไม่งั้นแสดงเป็นชั่วโมง

**บรรทัด 28**

```ts
}
```

ปิดฟังก์ชัน
