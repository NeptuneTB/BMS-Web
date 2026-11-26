# `backend/src/common/enums/device-category.enum.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/enums/`](README.md) · ไฟล์จริง: [`backend/src/common/enums/device-category.enum.ts`](../../../../../../backend/src/common/enums/device-category.enum.ts) · 18 บรรทัด

## ไฟล์นี้ทำอะไร

ตัวเลือกหมวดอุปกรณ์ (UPS / Battery / Chiller / Electrical) และชนิดฟอร์มตรวจ (std / trafo / mdb / hv)

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/equipment/equipment.service.ts`](../../modules/equipment/equipment.service.ts.md)
- [`backend/src/modules/inspection-occurrences/dto/record-filter.dto.ts`](../../modules/inspection-occurrences/dto/record-filter.dto.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `DeviceCategory`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 2](../../../../../../backend/src/common/enums/device-category.enum.ts#L2)

```ts
export const DeviceCategory = {
```

หมวดอุปกรณ์ (เมนูซ้าย)

### `DeviceCategory`

ชนิดข้อมูล (type) · export · [บรรทัด 8](../../../../../../backend/src/common/enums/device-category.enum.ts#L8)

```ts
export type DeviceCategory = (typeof DeviceCategory)[keyof typeof DeviceCategory];
```

### `FormType`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 11](../../../../../../backend/src/common/enums/device-category.enum.ts#L11)

```ts
export const FormType = {
```

ชนิดฟอร์มกรอกข้อมูล: std = UPS/Battery/Chiller, trafo = หม้อแปลง, mdb = แรงต่ำ, hv = แรงสูง

### `FormType`

ชนิดข้อมูล (type) · export · [บรรทัด 17](../../../../../../backend/src/common/enums/device-category.enum.ts#L17)

```ts
export type FormType = (typeof FormType)[keyof typeof FormType];
```
