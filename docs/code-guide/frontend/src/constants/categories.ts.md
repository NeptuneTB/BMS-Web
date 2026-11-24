# `frontend/src/constants/categories.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/constants/`](README.md) · ไฟล์จริง: [`frontend/src/constants/categories.ts`](../../../../../frontend/src/constants/categories.ts)

## ไฟล์นี้ทำอะไร

รายชื่อหมวดอุปกรณ์ที่แสดงในเมนูซ้าย

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/types/device.ts`](../types/device.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/mocks/handlers.ts`](../mocks/handlers.ts.md)
- [`frontend/src/pages/my-request/AddRequestForm.tsx`](../pages/my-request/AddRequestForm.tsx.md)
- [`frontend/src/utils/labels.ts`](../utils/labels.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import type { DeviceCategory } from '../types/device'
```

ดึงนิยามหมวดอุปกรณ์

**บรรทัด 3**

```ts
/** หมวดอุปกรณ์ในเมนูซ้าย */
```

คอมเมนต์

**บรรทัด 4**

```ts
export const CATEGORIES: { key: DeviceCategory; label: string }[] = [
```

สร้างรายการ CATEGORIES — แต่ละรายการมี key (รหัสหมวด) และ label (ชื่อที่แสดง)

**บรรทัด 5**

```ts
  { key: 'ups', label: 'UPS' },
```

UPS

**บรรทัด 6**

```ts
  { key: 'battery', label: 'Battery' },
```

Battery

**บรรทัด 7**

```ts
  { key: 'chiller', label: 'Chiller' },
```

Chiller

**บรรทัด 8**

```ts
  { key: 'electrical', label: 'Electrical System' },
```

ระบบไฟฟ้า (รหัส electrical แสดงเป็น Electrical System)

**บรรทัด 9**

```ts
]
```

ปิดรายการ
