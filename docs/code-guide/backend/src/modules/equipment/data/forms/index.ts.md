# `backend/src/modules/equipment/data/forms/index.ts`

> [หน้ารวม](../../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/equipment/data/forms/`](README.md) · ไฟล์จริง: [`backend/src/modules/equipment/data/forms/index.ts`](../../../../../../../../backend/src/modules/equipment/data/forms/index.ts)

## ไฟล์นี้ทำอะไร

รวมแบบฟอร์มตรวจไฟฟ้าทั้ง 3 แบบไว้ที่เดียว

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/equipment/data/forms/form-hv.data.ts`](form-hv.data.ts.md)
- [`backend/src/modules/equipment/data/forms/form-mdb.data.ts`](form-mdb.data.ts.md)
- [`backend/src/modules/equipment/data/forms/form-trafo.data.ts`](form-trafo.data.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { FORM_TRAFO } from './form-trafo.data.ts';
```

ดึง FORM_TRAFO มาใช้ — จากไฟล์ form-trafo.data.ts

**บรรทัด 2**

```ts
import { FORM_MDB } from './form-mdb.data.ts';
```

ดึง FORM_MDB มาใช้ — จากไฟล์ form-mdb.data.ts

**บรรทัด 3**

```ts
import { FORM_HV } from './form-hv.data.ts';
```

ดึง FORM_HV มาใช้ — จากไฟล์ form-hv.data.ts

**บรรทัด 5**

```ts
/** ฟอร์มตรวจสอบตามชนิด (std ไม่มีฟอร์มตรวจสอบ) */
```

คอมเมนต์: ฟอร์มตรวจสอบตามชนิด (std ไม่มีฟอร์มตรวจสอบ)

**บรรทัด 6**

```ts
export const FORMS = { trafo: FORM_TRAFO, mdb: FORM_MDB, hv: FORM_HV };
```

FORMS — จับคู่ชนิดแบบฟอร์มกับรายการหัวข้อ: trafo → หม้อแปลง, mdb → แรงต่ำ, hv → แรงสูง
