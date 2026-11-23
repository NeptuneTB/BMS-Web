# `backend/src/modules/equipment/data/forms/form-trafo.data.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/equipment/data/forms/form-trafo.data.ts`](../../../../../../../../../backend/src/modules/equipment/data/forms/form-trafo.data.ts) · [กลับหน้ารวม](../../../../../../README.md)

## ภาพรวม

หัวข้อแบบฟอร์มตรวจหม้อแปลง

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (13 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 14**

```ts
import type { InspectionField } from '../../entities/inspection-form.entity.ts';
```

ดึงชนิดข้อมูล InspectionField มาใช้ — จากไฟล์ inspection-form.entity.ts

**บรรทัด 16**

```ts
/** ฟอร์มตรวจสอบหม้อแปลง 1 และ 2 (FORM_TRAFO) */
```

คอมเมนต์: ฟอร์มตรวจสอบหม้อแปลง 1 และ 2 (FORM_TRAFO)

**บรรทัด 17**

```ts
export const FORM_TRAFO: InspectionField[] = [
```

เริ่มรายการหัวข้อแบบฟอร์มหม้อแปลง (FORM_TRAFO) และส่งออก

**บรรทัด 18**

```ts
  // TODO
```

ยังไม่ได้ทำ — ต้องใส่หัวข้อเหมือนใน frontend/src/mocks/seed.ts

**บรรทัด 19**

```ts
];
```

ปิดรายการ (ตอนนี้ยังว่าง)
