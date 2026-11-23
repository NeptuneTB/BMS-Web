# `backend/src/modules/equipment/entities/equipment.entity.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/equipment/entities/equipment.entity.ts`](../../../../../../../../backend/src/modules/equipment/entities/equipment.entity.ts) · [กลับหน้ารวม](../../../../../README.md)

## ภาพรวม

รูปร่างข้อมูลของ "อุปกรณ์" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (13 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 14**

```ts
import type { DeviceCategory, FormType } from '../../../common/enums/device-category.enum.ts';
```

ดึงชนิดข้อมูล DeviceCategory, FormType มาใช้ — จากไฟล์ device-category.enum.ts

**บรรทัด 16**

```ts
/** อุปกรณ์ 1 ตัว (UPS 1, Battery 2, หม้อแปลง 1 ฯลฯ) */
```

คอมเมนต์: อุปกรณ์ 1 ตัว (UPS 1, Battery 2, หม้อแปลง 1 ฯลฯ)

**บรรทัด 17**

```ts
export interface Equipment {
```

เริ่มประกาศ รูปร่างข้อมูล Equipment และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 18**

```ts
  id: string; // เช่น ups-1, elec-3
```

id — รหัส (ข้อความ) — เช่น ups-1, elec-3

**บรรทัด 19**

```ts
  cat: DeviceCategory;
```

cat — หมวด (ชนิด DeviceCategory)

**บรรทัด 20**

```ts
  name: string;
```

name — ชื่อ (ข้อความ)

**บรรทัด 21**

```ts
  tag?: string; // ป้ายแยกชื่อซ้ำ เช่น FCU-01
```

tag — ป้ายแยกอุปกรณ์ชื่อซ้ำ (ข้อความ, ไม่บังคับ) — ป้ายแยกชื่อซ้ำ เช่น FCU-01

**บรรทัด 22**

```ts
  form: FormType;
```

form — ชนิดแบบฟอร์มตรวจ (ชนิด FormType)

**บรรทัด 23**

```ts
  hasDetail: boolean; // มีแถว Model / S/N หรือไม่
```

hasDetail — มีแถว Model/S/N ไหม (จริง/เท็จ) — มีแถว Model / S/N หรือไม่

**บรรทัด 24**

```ts
  model: string;
```

model — รุ่น (ข้อความ)

**บรรทัด 25**

```ts
  sn: string;
```

sn — เลขเครื่อง (S/N) (ข้อความ)

**บรรทัด 26**

```ts
  location: string;
```

location — ตำแหน่ง (ข้อความ)

**บรรทัด 27**

```ts
}
```

ปิด class / รูปร่างข้อมูล
