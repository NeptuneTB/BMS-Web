# `packages/shared/src/devices.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `packages/shared/src/`](README.md) · ไฟล์จริง: [`packages/shared/src/devices.ts`](../../../../../packages/shared/src/devices.ts) · 279 บรรทัด

## ไฟล์นี้ทำอะไร

รายการอุปกรณ์ 17 ตัว หมวด ตัวเลือก Service และโครงฟอร์มตรวจไฟฟ้า (หม้อแปลง / MDB / HV) — ข้อมูลชุดเดียวที่ทั้งสองฝั่งใช้

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`packages/shared/src/index.ts`](index.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `DeviceCategory`

ชนิดข้อมูล (type) · export · [บรรทัด 2](../../../../../packages/shared/src/devices.ts#L2)

```ts
export type DeviceCategory = 'ups' | 'battery' | 'chiller' | 'electrical';
```

หมวดอุปกรณ์ (เมนูซ้าย)

### `FormType`

ชนิดข้อมูล (type) · export · [บรรทัด 4](../../../../../packages/shared/src/devices.ts#L4)

```ts
export type FormType = 'std' | 'trafo' | 'mdb' | 'hv';
```

ชนิดแบบฟอร์มตรวจ: std = UPS/Battery/Chiller, trafo = หม้อแปลง, mdb = แรงต่ำ, hv = แรงสูง

### `Device`

ชนิดข้อมูล (type) · export · [บรรทัด 7](../../../../../packages/shared/src/devices.ts#L7)

```ts
export interface Device {
```

อุปกรณ์ 1 ตัว (UPS 1, Battery 2, หม้อแปลง 1 ฯลฯ)

### `InspectionFieldKind`

ชนิดข้อมูล (type) · export · [บรรทัด 19](../../../../../packages/shared/src/devices.ts#L19)

```ts
export type InspectionFieldKind = 'status' | 'header' | 'options' | 'text' | 'ohm';
```

### `InspectionField`

ชนิดข้อมูล (type) · export · [บรรทัด 22](../../../../../packages/shared/src/devices.ts#L22)

```ts
export interface InspectionField {
```

หัวข้อในฟอร์มตรวจสอบไฟฟ้า 1 แถว

### `CATEGORIES`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 35](../../../../../packages/shared/src/devices.ts#L35)

```ts
export const CATEGORIES: readonly { key: DeviceCategory; label: string }[] = [
```

หมวดอุปกรณ์ในเมนูซ้าย (ลำดับการแสดง)

### `catLabel`

ฟังก์ชัน · export · [บรรทัด 43](../../../../../packages/shared/src/devices.ts#L43)

```ts
export function catLabel(key: string)
```

ชื่อหมวดจาก key

### `devLabel`

ฟังก์ชัน · export · [บรรทัด 48](../../../../../packages/shared/src/devices.ts#L48)

```ts
export function devLabel(d: { name: string; tag?: string | null })
```

ชื่อแสดงผลอุปกรณ์ (ต่อ tag ถ้ามีชื่อซ้ำ) เช่น Fan Coil Unit (FCU) [FCU-01]

### `DEVICES`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 57](../../../../../packages/shared/src/devices.ts#L57)

```ts
export const DEVICES: readonly Device[] = [
```

รายการอุปกรณ์ทั้งหมด: UPS (2) / Battery (4) / Chiller (7) / Electrical (4)
ล็อกไว้ตายตัว (รหัส / ชื่อ / หมวด) — แก้ได้แค่ model / sn / location
ใช้เป็นข้อมูลตั้งต้นตอนใส่ลงฐานข้อมูล (backend/prisma/seed.ts) และข้อมูลจำลองของหน้าเว็บ (frontend/src/mocks)

### `FORMS`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 237](../../../../../packages/shared/src/devices.ts#L237)

```ts
export const FORMS: Partial<Record<FormType, readonly InspectionField[]>> = {
```

ฟอร์มตรวจสอบตามชนิด (std ไม่มีฟอร์มตรวจสอบ)

### `serviceOptions`

ฟังก์ชัน · export · [บรรทัด 244](../../../../../packages/shared/src/devices.ts#L244)

```ts
export function serviceOptions(id: string): string[]
```

ตัวเลือก Service ของแต่ละอุปกรณ์
