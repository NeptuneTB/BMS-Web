# `backend/src/modules/equipment/data/categories.data.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/equipment/data/categories.data.ts`](../../../../../../../../backend/src/modules/equipment/data/categories.data.ts) · [กลับหน้ารวม](../../../../../README.md)

## ภาพรวม

รายชื่อหมวดอุปกรณ์ตั้งต้น (ยกมาจาก mockup)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (10 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 11**

```ts
import { DeviceCategory } from '../../../common/enums/device-category.enum.ts';
```

ดึง DeviceCategory มาใช้ — จากไฟล์ device-category.enum.ts

**บรรทัด 13**

```ts
/** หมวดอุปกรณ์ในเมนูซ้าย */
```

คอมเมนต์: หมวดอุปกรณ์ในเมนูซ้าย

**บรรทัด 14**

```ts
export const CATEGORIES = [
```

เริ่มรายการ CATEGORIES (หมวดอุปกรณ์) และส่งออก

**บรรทัด 15–18**

```ts
  { key: DeviceCategory.Ups, label: 'UPS' },
  { key: DeviceCategory.Battery, label: 'Battery' },
  { key: DeviceCategory.Chiller, label: 'Chiller' },
  { key: DeviceCategory.Electrical, label: 'Electrical System' },
```

หมวด 4 หมวด แต่ละรายการมี key (รหัสหมวดจากรายการตายตัว) และ label (ชื่อที่แสดง): UPS, Battery, Chiller, Electrical System

**บรรทัด 19**

```ts
];
```

ปิดรายการ
