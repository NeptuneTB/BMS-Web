# `backend/src/modules/equipment/entities/equipment.entity.ts`

> [หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/equipment/entities/`](README.md) · ไฟล์จริง: [`backend/src/modules/equipment/entities/equipment.entity.ts`](../../../../../../../backend/src/modules/equipment/entities/equipment.entity.ts)

## ไฟล์นี้ทำอะไร

รูปร่างข้อมูลของ "อุปกรณ์" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/common/enums/device-category.enum.ts`](../../../common/enums/device-category.enum.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/equipment/data/equipment.data.ts`](../data/equipment.data.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import type { DeviceCategory, FormType } from '../../../common/enums/device-category.enum.ts';
```

ดึงชนิดข้อมูล DeviceCategory, FormType มาใช้ — จากไฟล์ device-category.enum.ts

**บรรทัด 3**

```ts
/** อุปกรณ์ 1 ตัว (UPS 1, Battery 2, หม้อแปลง 1 ฯลฯ) */
```

คอมเมนต์: อุปกรณ์ 1 ตัว (UPS 1, Battery 2, หม้อแปลง 1 ฯลฯ)

**บรรทัด 4**

```ts
export interface Equipment {
```

เริ่มประกาศ รูปร่างข้อมูล Equipment และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 5**

```ts
  id: string; // เช่น ups-1, elec-3
```

id — รหัส (ข้อความ) — เช่น ups-1, elec-3

**บรรทัด 6**

```ts
  cat: DeviceCategory;
```

cat — หมวด (ชนิด DeviceCategory)

**บรรทัด 7**

```ts
  name: string;
```

name — ชื่อ (ข้อความ)

**บรรทัด 8**

```ts
  tag?: string; // ป้ายแยกชื่อซ้ำ เช่น FCU-01
```

tag — ป้ายแยกอุปกรณ์ชื่อซ้ำ (ข้อความ, ไม่บังคับ) — ป้ายแยกชื่อซ้ำ เช่น FCU-01

**บรรทัด 9**

```ts
  form: FormType;
```

form — ชนิดแบบฟอร์มตรวจ (ชนิด FormType)

**บรรทัด 10**

```ts
  hasDetail: boolean; // มีแถว Model / S/N หรือไม่
```

hasDetail — มีแถว Model/S/N ไหม (จริง/เท็จ) — มีแถว Model / S/N หรือไม่

**บรรทัด 11**

```ts
  model: string;
```

model — รุ่น (ข้อความ)

**บรรทัด 12**

```ts
  sn: string;
```

sn — เลขเครื่อง (S/N) (ข้อความ)

**บรรทัด 13**

```ts
  location: string;
```

location — ตำแหน่ง (ข้อความ)

**บรรทัด 14**

```ts
}
```

ปิด class / รูปร่างข้อมูล
