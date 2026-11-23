# `backend/src/modules/equipment/data/forms/form-mdb.data.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/equipment/data/forms/form-mdb.data.ts`](../../../../../../../../../backend/src/modules/equipment/data/forms/form-mdb.data.ts) · [กลับหน้ารวม](../../../../../../README.md)

## ภาพรวม

หัวข้อแบบฟอร์มตรวจแผงไฟแรงต่ำ (MDB)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (13 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 14**

```ts
import type { InspectionField } from '../../entities/inspection-form.entity.ts';
```

ดึงชนิดข้อมูล InspectionField มาใช้ — จากไฟล์ inspection-form.entity.ts

**บรรทัด 16**

```ts
/** ฟอร์มตรวจสอบระบบไฟฟ้าแรงต่ำ MDB (FORM_MDB) */
```

คอมเมนต์: ฟอร์มตรวจสอบระบบไฟฟ้าแรงต่ำ MDB (FORM_MDB)

**บรรทัด 17**

```ts
export const FORM_MDB: InspectionField[] = [
```

เริ่มรายการหัวข้อแบบฟอร์มแผงไฟแรงต่ำ (FORM_MDB) และส่งออก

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
