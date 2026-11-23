# `backend/src/modules/equipment/data/forms/index.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/equipment/data/forms/index.ts`](../../../../../../../../../backend/src/modules/equipment/data/forms/index.ts) · [กลับหน้ารวม](../../../../../../README.md)

## ภาพรวม

รวมแบบฟอร์มตรวจไฟฟ้าทั้ง 3 แบบไว้ที่เดียว

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (12 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 13**

```ts
import { FORM_TRAFO } from './form-trafo.data.ts';
```

ดึง FORM_TRAFO มาใช้ — จากไฟล์ form-trafo.data.ts

**บรรทัด 14**

```ts
import { FORM_MDB } from './form-mdb.data.ts';
```

ดึง FORM_MDB มาใช้ — จากไฟล์ form-mdb.data.ts

**บรรทัด 15**

```ts
import { FORM_HV } from './form-hv.data.ts';
```

ดึง FORM_HV มาใช้ — จากไฟล์ form-hv.data.ts

**บรรทัด 17**

```ts
/** ฟอร์มตรวจสอบตามชนิด (std ไม่มีฟอร์มตรวจสอบ) */
```

คอมเมนต์: ฟอร์มตรวจสอบตามชนิด (std ไม่มีฟอร์มตรวจสอบ)

**บรรทัด 18**

```ts
export const FORMS = { trafo: FORM_TRAFO, mdb: FORM_MDB, hv: FORM_HV };
```

FORMS — จับคู่ชนิดแบบฟอร์มกับรายการหัวข้อ: trafo → หม้อแปลง, mdb → แรงต่ำ, hv → แรงสูง
