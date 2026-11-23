# `frontend/src/constants/categories.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/constants/categories.ts`](../../../../../../frontend/src/constants/categories.ts) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

รายชื่อหมวดอุปกรณ์ที่แสดงในเมนูซ้าย

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (15 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 16**

```ts
import type { DeviceCategory } from '../types/device'
```

ดึงนิยามหมวดอุปกรณ์

**บรรทัด 18**

```ts
/** หมวดอุปกรณ์ในเมนูซ้าย */
```

คอมเมนต์

**บรรทัด 19**

```ts
export const CATEGORIES: { key: DeviceCategory; label: string }[] = [
```

สร้างรายการ CATEGORIES — แต่ละรายการมี key (รหัสหมวด) และ label (ชื่อที่แสดง)

**บรรทัด 20**

```ts
  { key: 'ups', label: 'UPS' },
```

UPS

**บรรทัด 21**

```ts
  { key: 'battery', label: 'Battery' },
```

Battery

**บรรทัด 22**

```ts
  { key: 'chiller', label: 'Chiller' },
```

Chiller

**บรรทัด 23**

```ts
  { key: 'electrical', label: 'Electrical System' },
```

ระบบไฟฟ้า (รหัส electrical แสดงเป็น Electrical System)

**บรรทัด 24**

```ts
]
```

ปิดรายการ
