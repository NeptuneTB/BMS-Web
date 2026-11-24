# `backend/src/common/enums/device-category.enum.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/enums/`](README.md) · ไฟล์จริง: [`backend/src/common/enums/device-category.enum.ts`](../../../../../../backend/src/common/enums/device-category.enum.ts)

## ไฟล์นี้ทำอะไร

หมวดอุปกรณ์ และชนิดแบบฟอร์มตรวจ (ตรงกับหน้าเว็บ)

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/equipment/data/categories.data.ts`](../../modules/equipment/data/categories.data.ts.md)
- [`backend/src/modules/equipment/entities/equipment.entity.ts`](../../modules/equipment/entities/equipment.entity.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** หมวดอุปกรณ์ (เมนูซ้าย) */
```

คอมเมนต์

**บรรทัด 2–7**

```ts
export enum DeviceCategory {
  Ups = 'ups',
  Battery = 'battery',
  Chiller = 'chiller',
  Electrical = 'electrical',
}
```

หมวด: ups, battery, chiller, electrical

**บรรทัด 9**

```ts
/** ชนิดฟอร์มกรอกข้อมูล: std = UPS/Battery/Chiller, trafo = หม้อแปลง, mdb = แรงต่ำ, hv = แรงสูง */
```

คอมเมนต์อธิบายชนิดแบบฟอร์ม

**บรรทัด 10–15**

```ts
export enum FormType {
  Std = 'std',
  Trafo = 'trafo',
  Mdb = 'mdb',
  Hv = 'hv',
}
```

แบบฟอร์ม: std (มาตรฐาน), trafo (หม้อแปลง), mdb (แรงต่ำ), hv (แรงสูง)
