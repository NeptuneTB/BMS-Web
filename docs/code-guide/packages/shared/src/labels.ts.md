# `packages/shared/src/labels.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `packages/shared/src/`](README.md) · ไฟล์จริง: [`packages/shared/src/labels.ts`](../../../../../packages/shared/src/labels.ts) · 82 บรรทัด

## ไฟล์นี้ทำอะไร

ข้อความไทยของบทบาท / สถานะ Request / สถานะและความเร่งด่วนของ Work Order / รอบตรวจ และชื่อหมวด / อุปกรณ์ — ใช้ทั้งหน้าเว็บและรายงาน

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`packages/shared/src/index.ts`](index.ts.md)
- [`packages/shared/src/permissions.ts`](permissions.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `Role`

ชนิดข้อมูล (type) · export · [บรรทัด 6](../../../../../packages/shared/src/labels.ts#L6)

```ts
export type Role = 'SUPER_ADMIN' | 'ADMIN' | 'TECHNICIAN' | 'VIEWER';
```

รหัสสถานะของ backend -> ข้อความภาษาไทยที่แสดงบนเว็บ / ในรายงาน (ชุดเดียว ใช้ทั้งสองฝั่ง)
หน้าเว็บใช้ข้อความไทยเป็นค่าของสถานะโดยตรง (type ใน frontend/src/types สร้างจาก map เหล่านี้)

### `ROLES`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 7](../../../../../packages/shared/src/labels.ts#L7)

```ts
export const ROLES: readonly Role[] = ['SUPER_ADMIN', 'ADMIN', 'TECHNICIAN', 'VIEWER'];
```

### `ROLE_NAME`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 10](../../../../../packages/shared/src/labels.ts#L10)

```ts
export const ROLE_NAME: Record<Role, string> = {
```

ชื่อบทบาทแบบสั้น

### `RECORD_STATUS_TH`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 18](../../../../../packages/shared/src/labels.ts#L18)

```ts
export const RECORD_STATUS_TH = {
```

สถานะ Request / งานตรวจ

### `RecordStatusCode`

ชนิดข้อมูล (type) · export · [บรรทัด 26](../../../../../packages/shared/src/labels.ts#L26)

```ts
export type RecordStatusCode = keyof typeof RECORD_STATUS_TH;
```

### `RecordStatusTh`

ชนิดข้อมูล (type) · export · [บรรทัด 27](../../../../../packages/shared/src/labels.ts#L27)

```ts
export type RecordStatusTh = (typeof RECORD_STATUS_TH)[RecordStatusCode];
```

### `WO_STATUS_TH`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 30](../../../../../packages/shared/src/labels.ts#L30)

```ts
export const WO_STATUS_TH = {
```

สถานะ Work Order

### `WorkOrderStatusCode`

ชนิดข้อมูล (type) · export · [บรรทัด 39](../../../../../packages/shared/src/labels.ts#L39)

```ts
export type WorkOrderStatusCode = keyof typeof WO_STATUS_TH;
```

### `WorkOrderStatusTh`

ชนิดข้อมูล (type) · export · [บรรทัด 40](../../../../../packages/shared/src/labels.ts#L40)

```ts
export type WorkOrderStatusTh = (typeof WO_STATUS_TH)[WorkOrderStatusCode];
```

### `WO_PRIORITY_TH`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 43](../../../../../packages/shared/src/labels.ts#L43)

```ts
export const WO_PRIORITY_TH = {
```

ความเร่งด่วน Work Order

### `WorkOrderPriorityCode`

ชนิดข้อมูล (type) · export · [บรรทัด 49](../../../../../packages/shared/src/labels.ts#L49)

```ts
export type WorkOrderPriorityCode = keyof typeof WO_PRIORITY_TH;
```

### `WorkOrderPriorityTh`

ชนิดข้อมูล (type) · export · [บรรทัด 50](../../../../../packages/shared/src/labels.ts#L50)

```ts
export type WorkOrderPriorityTh = (typeof WO_PRIORITY_TH)[WorkOrderPriorityCode];
```

### `RECURRENCE_UNIT_TH`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 53](../../../../../packages/shared/src/labels.ts#L53)

```ts
export const RECURRENCE_UNIT_TH = {
```

หน่วยรอบตรวจ (ทุก N วัน / สัปดาห์ / เดือน / ปี — นับจากวันที่กำหนด)

### `RecurrenceUnit`

ชนิดข้อมูล (type) · export · [บรรทัด 59](../../../../../packages/shared/src/labels.ts#L59)

```ts
export type RecurrenceUnit = keyof typeof RECURRENCE_UNIT_TH;
```

### `recurrenceLabel`

ฟังก์ชัน · export · [บรรทัด 62](../../../../../packages/shared/src/labels.ts#L62)

```ts
export function recurrenceLabel(r?: { unit: RecurrenceUnit; interval: number } | null)
```

ข้อความรอบตรวจ เช่น "ทุก 3 เดือน" (null = ครั้งเดียว)

### `invert`

ฟังก์ชัน · export · [บรรทัด 68](../../../../../packages/shared/src/labels.ts#L68)

```ts
export function invert<K extends string, V extends string>(m: Record<K, V>)
```

สลับ key <-> value ของ map ข้างบน (ข้อความไทย -> รหัส)

### `fmtDate`

ฟังก์ชัน · export · [บรรทัด 73](../../../../../packages/shared/src/labels.ts#L73)

```ts
export function fmtDate(s?: string | null)
```

วันที่ 'YYYY-MM-DD' -> 'DD-MM-YYYY' (รูปแบบที่แสดงบนเว็บ / ในรายงาน)

### `MONTH_TH`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 78](../../../../../packages/shared/src/labels.ts#L78)

```ts
export const MONTH_TH: readonly string[] = [
```

ชื่อเดือนภาษาไทย (index 0 = มกราคม)
