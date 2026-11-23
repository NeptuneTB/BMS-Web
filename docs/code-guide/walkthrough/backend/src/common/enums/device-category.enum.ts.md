# `backend/src/common/enums/device-category.enum.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/common/enums/device-category.enum.ts`](../../../../../../../backend/src/common/enums/device-category.enum.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

หมวดอุปกรณ์ และชนิดแบบฟอร์มตรวจ (ตรงกับหน้าเว็บ)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (11 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 12**

```ts
/** หมวดอุปกรณ์ (เมนูซ้าย) */
```

คอมเมนต์

**บรรทัด 13–18**

```ts
export enum DeviceCategory {
  Ups = 'ups',
  Battery = 'battery',
  Chiller = 'chiller',
  Electrical = 'electrical',
}
```

หมวด: ups, battery, chiller, electrical

**บรรทัด 20**

```ts
/** ชนิดฟอร์มกรอกข้อมูล: std = UPS/Battery/Chiller, trafo = หม้อแปลง, mdb = แรงต่ำ, hv = แรงสูง */
```

คอมเมนต์อธิบายชนิดแบบฟอร์ม

**บรรทัด 21–26**

```ts
export enum FormType {
  Std = 'std',
  Trafo = 'trafo',
  Mdb = 'mdb',
  Hv = 'hv',
}
```

แบบฟอร์ม: std (มาตรฐาน), trafo (หม้อแปลง), mdb (แรงต่ำ), hv (แรงสูง)
