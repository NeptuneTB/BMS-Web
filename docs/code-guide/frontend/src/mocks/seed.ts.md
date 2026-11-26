# `frontend/src/mocks/seed.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/mocks/`](README.md) · ไฟล์จริง: [`frontend/src/mocks/seed.ts`](../../../../../frontend/src/mocks/seed.ts) · 210 บรรทัด

## ไฟล์นี้ทำอะไร

ข้อมูลตั้งต้นของ backend จำลอง: บัญชีทดสอบ อุปกรณ์ รายการตัวอย่าง ไฟล์ตัวอย่าง

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/types/user.ts`](../types/user.ts.md) — `User`
- [`frontend/src/types/device.ts`](../types/device.ts.md) — `Device`, `InspectionField`, `InspectionValue`
- [`frontend/src/types/record.ts`](../types/record.ts.md) — `MaintenanceRecord`
- [`packages/shared/src/demo.ts`](../../../packages/shared/src/demo.ts.md) — `DEMO_ACCOUNTS`
- [`packages/shared/src/index.ts`](../../../packages/shared/src/index.ts.md) — `DEVICES`, `FORMS`, `serviceOptions`
- [`frontend/src/utils/date.ts`](../utils/date.ts.md) — `ymd`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/mocks/handlers.ts`](handlers.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `MockAccount`

ชนิดข้อมูล (type) · export · [บรรทัด 9](../../../../../frontend/src/mocks/seed.ts#L9)

```ts
export type MockAccount = User & { password: string }
```

บัญชีในฐานข้อมูลจำลอง (เก็บรหัสผ่านไว้ตรวจตอนล็อกอิน)

### `MockAttachment`

ชนิดข้อมูล (type) · export · [บรรทัด 12](../../../../../frontend/src/mocks/seed.ts#L12)

```ts
export type MockAttachment = { id: string; name: string; mime: string; size: number; src: 'seed' | 'blob'; key?: string }
```

ไฟล์แนบในฐานข้อมูลจำลอง: seed = ไฟล์ตัวอย่างใน mocks/assets, blob = ไฟล์ที่อัปโหลด (IndexedDB)

### `MockRecord`

ชนิดข้อมูล (type) · export · [บรรทัด 13](../../../../../frontend/src/mocks/seed.ts#L13)

```ts
export type MockRecord = Omit<MaintenanceRecord, 'images' | 'files'> & { images: MockAttachment[]; files: MockAttachment[] }
```

### `MockDb`

ชนิดข้อมูล (type) · export · [บรรทัด 15](../../../../../frontend/src/mocks/seed.ts#L15)

```ts
export interface MockDb {
```

### `DEVICES, FORMS, serviceOptions`

ส่งต่อ (re-export) · export · [บรรทัด 23](../../../../../frontend/src/mocks/seed.ts#L23)

```ts
export { DEVICES, FORMS, serviceOptions } from '@bms/shared'
```

### `SEED_FILES`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 27](../../../../../frontend/src/mocks/seed.ts#L27)

```ts
export const SEED_FILES: Record<string, { name: string; mime: string }> = {
```

### `sigSvg`

ฟังก์ชัน · [บรรทัด 42](../../../../../frontend/src/mocks/seed.ts#L42)

```ts
function sigSvg(name: string)
```

ลายเซ็นสมมติ (SVG) จากชื่อ — ชื่อเดียวกันได้ลายเซ็นเดิมทุกครั้ง

#### `sigSvg › r`

ฟังก์ชันย่อย · [บรรทัด 45](../../../../../frontend/src/mocks/seed.ts#L45)

```ts
const r = () => {
```

### `description`

ฟังก์ชัน · [บรรทัด 61](../../../../../frontend/src/mocks/seed.ts#L61)

```ts
function description(id: string)
```

### `images`

ฟังก์ชัน · [บรรทัด 73](../../../../../frontend/src/mocks/seed.ts#L73)

```ts
function images(id: string)
```

### `techOf`

ฟังก์ชัน · [บรรทัด 84](../../../../../frontend/src/mocks/seed.ts#L84)

```ts
function techOf(id: string)
```

ช่างประจำอุปกรณ์

### `emptySig`

ฟังก์ชัน · [บรรทัด 105](../../../../../frontend/src/mocks/seed.ts#L105)

```ts
const emptySig = () => ({ company: '', name: '', signature: '', date: '' })
```

### `seedInspection`

ฟังก์ชัน · [บรรทัด 108](../../../../../frontend/src/mocks/seed.ts#L108)

```ts
function seedInspection(form: readonly InspectionField[], done: boolean, rnd: () => number)
```

ผลตรวจฟอร์มไฟฟ้าสมมติ: ส่วนใหญ่ "ปกติ" มี "ต้องปรับปรุง" บางข้อ

### `buildSeed`

ฟังก์ชัน · export · [บรรทัด 125](../../../../../frontend/src/mocks/seed.ts#L125)

```ts
export function buildSeed(): MockDb
```

สร้างฐานข้อมูลจำลองชุดแรก (วันที่อิงจากเดือนปัจจุบัน)

#### `buildSeed › dateOf`

ฟังก์ชันย่อย · [บรรทัด 130](../../../../../frontend/src/mocks/seed.ts#L130)

```ts
const dateOf = (off: number, day: number) => {
```

#### `buildSeed › rnd`

ฟังก์ชันย่อย · [บรรทัด 137](../../../../../frontend/src/mocks/seed.ts#L137)

```ts
const rnd = () => {
```

#### `buildSeed › pick`

ฟังก์ชันย่อย · [บรรทัด 141](../../../../../frontend/src/mocks/seed.ts#L141)

```ts
const pick = <T,>(arr: T[]) => arr[Math.floor(rnd() * arr.length)]
```

#### `buildSeed › acc`

ฟังก์ชันย่อย · [บรรทัด 144](../../../../../frontend/src/mocks/seed.ts#L144)

```ts
const acc = (u: string) => accounts.find((a) => a.username === u)!
```

#### `buildSeed › attId`

ฟังก์ชันย่อย · [บรรทัด 149](../../../../../frontend/src/mocks/seed.ts#L149)

```ts
const attId = () => 'S' + attSeq++
```

#### `buildSeed › seedAtt`

ฟังก์ชันย่อย · [บรรทัด 150](../../../../../frontend/src/mocks/seed.ts#L150)

```ts
const seedAtt = (key: string, size: number, name?: string): MockAttachment => ({
```
