# `backend/src/modules/equipment/data/forms/form-trafo.data.ts`

> [หน้ารวม](../../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/equipment/data/forms/`](README.md) · ไฟล์จริง: [`backend/src/modules/equipment/data/forms/form-trafo.data.ts`](../../../../../../../../backend/src/modules/equipment/data/forms/form-trafo.data.ts)

## ไฟล์นี้ทำอะไร

หัวข้อแบบฟอร์มตรวจหม้อแปลง

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/equipment/entities/inspection-form.entity.ts`](../../entities/inspection-form.entity.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/equipment/data/forms/index.ts`](index.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import type { InspectionField } from '../../entities/inspection-form.entity.ts';
```

ดึงชนิดข้อมูล InspectionField มาใช้ — จากไฟล์ inspection-form.entity.ts

**บรรทัด 3**

```ts
/** ฟอร์มตรวจสอบหม้อแปลง 1 และ 2 (FORM_TRAFO) */
```

คอมเมนต์: ฟอร์มตรวจสอบหม้อแปลง 1 และ 2 (FORM_TRAFO)

**บรรทัด 4**

```ts
export const FORM_TRAFO: InspectionField[] = [
```

เริ่มรายการหัวข้อแบบฟอร์มหม้อแปลง (FORM_TRAFO) และส่งออก

**บรรทัด 5**

```ts
  // TODO
```

ยังไม่ได้ทำ — ต้องใส่หัวข้อเหมือนใน frontend/src/mocks/seed.ts

**บรรทัด 6**

```ts
];
```

ปิดรายการ (ตอนนี้ยังว่าง)
