# `backend/src/modules/equipment/data/categories.data.ts`

> [หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/equipment/data/`](README.md) · ไฟล์จริง: [`backend/src/modules/equipment/data/categories.data.ts`](../../../../../../../backend/src/modules/equipment/data/categories.data.ts)

## ไฟล์นี้ทำอะไร

รายชื่อหมวดอุปกรณ์ตั้งต้น (ยกมาจาก mockup)

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/common/enums/device-category.enum.ts`](../../../common/enums/device-category.enum.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { DeviceCategory } from '../../../common/enums/device-category.enum.ts';
```

ดึง DeviceCategory มาใช้ — จากไฟล์ device-category.enum.ts

**บรรทัด 3**

```ts
/** หมวดอุปกรณ์ในเมนูซ้าย */
```

คอมเมนต์: หมวดอุปกรณ์ในเมนูซ้าย

**บรรทัด 4**

```ts
export const CATEGORIES = [
```

เริ่มรายการ CATEGORIES (หมวดอุปกรณ์) และส่งออก

**บรรทัด 5–8**

```ts
  { key: DeviceCategory.Ups, label: 'UPS' },
  { key: DeviceCategory.Battery, label: 'Battery' },
  { key: DeviceCategory.Chiller, label: 'Chiller' },
  { key: DeviceCategory.Electrical, label: 'Electrical System' },
```

หมวด 4 หมวด แต่ละรายการมี key (รหัสหมวดจากรายการตายตัว) และ label (ชื่อที่แสดง): UPS, Battery, Chiller, Electrical System

**บรรทัด 9**

```ts
];
```

ปิดรายการ
