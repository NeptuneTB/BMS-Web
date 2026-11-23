# `backend/src/modules/equipment/data/equipment.data.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/equipment/data/equipment.data.ts`](../../../../../../../../backend/src/modules/equipment/data/equipment.data.ts) · [กลับหน้ารวม](../../../../../README.md)

## ภาพรวม

รายชื่ออุปกรณ์ตั้งต้น (ยกมาจาก mockup) — ยังเป็น TODO

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (10 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 11**

```ts
import type { Equipment } from '../entities/equipment.entity.ts';
```

ดึงชนิดข้อมูล Equipment มาใช้ — จากไฟล์ equipment.entity.ts

**บรรทัด 13**

```ts
/** รายการอุปกรณ์ทั้งหมด: UPS (2) / Battery (4) / Chiller (7) / Electrical (4) — ใส่ข้อมูลจาก DEVICES ใน mockup */
```

คอมเมนต์: รายการอุปกรณ์ทั้งหมด: UPS (2) / Battery (4) / Chiller (7) / Electrical (4) — ใส่ข้อมูลจาก DEVICES ใน mockup

**บรรทัด 14**

```ts
export const DEVICES: Equipment[] = [
```

เริ่มรายการ DEVICES (อุปกรณ์ทั้งหมด ตามรูปร่างข้อมูล Equipment) และส่งออก

**บรรทัด 15–18**

```ts
  // TODO: ups-1, ups-2
  // TODO: battery-1 .. battery-4
  // TODO: chiller-1 .. chiller-7
  // TODO: elec-1 (mdb), elec-2 (hv), elec-3, elec-4 (trafo)
```

ป้ายยังไม่ได้ทำ — บอกว่าต้องใส่อุปกรณ์อะไรบ้าง: UPS 2 ตัว, Battery 4 ตัว, Chiller 7 ตัว, ระบบไฟฟ้า 4 ตัว (ข้อมูลจริงอยู่ใน frontend/src/mocks/seed.ts)

**บรรทัด 19**

```ts
];
```

ปิดรายการ (ตอนนี้ยังว่าง)
