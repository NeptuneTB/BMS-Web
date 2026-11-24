# `frontend/src/types/device.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/types/`](README.md) · ไฟล์จริง: [`frontend/src/types/device.ts`](../../../../../frontend/src/types/device.ts)

## ไฟล์นี้ทำอะไร

นิยามอุปกรณ์ตาม mockup และหัวข้อในแบบฟอร์มตรวจไฟฟ้า

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/api/equipment.api.ts`](../api/equipment.api.ts.md)
- [`frontend/src/components/detail/DetailHeader.tsx`](../components/detail/DetailHeader.tsx.md)
- [`frontend/src/components/detail/MoreMenu.tsx`](../components/detail/MoreMenu.tsx.md)
- [`frontend/src/components/detail/sections/InspectionSection.tsx`](../components/detail/sections/InspectionSection.tsx.md)
- [`frontend/src/components/detail/sections/RequestSection.tsx`](../components/detail/sections/RequestSection.tsx.md)
- [`frontend/src/config/routes.ts`](../config/routes.ts.md)
- [`frontend/src/constants/categories.ts`](../constants/categories.ts.md)
- [`frontend/src/mocks/handlers.ts`](../mocks/handlers.ts.md)
- [`frontend/src/mocks/seed.ts`](../mocks/seed.ts.md)
- [`frontend/src/pages/category/CategoryPage.tsx`](../pages/category/CategoryPage.tsx.md)
- [`frontend/src/pages/my-request/AddRequestForm.tsx`](../pages/my-request/AddRequestForm.tsx.md)
- [`frontend/src/types/notification.ts`](notification.ts.md)
- [`frontend/src/types/record.ts`](record.ts.md)
- [`frontend/src/utils/labels.ts`](../utils/labels.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
export type DeviceCategory = 'ups' | 'battery' | 'chiller' | 'electrical'
```

หมวดอุปกรณ์มี 4 แบบ: ups, battery, chiller, electrical

**บรรทัด 2**

```ts
export type FormType = 'std' | 'trafo' | 'mdb' | 'hv'
```

ชนิดแบบฟอร์ม: std (มาตรฐาน ใช้กับ UPS/Battery/Chiller), trafo (หม้อแปลง), mdb (แผงไฟแรงต่ำ), hv (ไฟแรงสูง)

**บรรทัด 4**

```ts
/** อุปกรณ์ */
```

คอมเมนต์

**บรรทัด 5**

```ts
export interface Device {
```

เริ่มนิยามอุปกรณ์ 1 ตัว

**บรรทัด 6**

```ts
  id: string
```

รหัสอุปกรณ์ (เช่น ups-1)

**บรรทัด 7**

```ts
  cat: DeviceCategory
```

หมวด

**บรรทัด 8**

```ts
  name: string
```

ชื่ออุปกรณ์

**บรรทัด 9–10**

```ts
  /** ป้ายแยกอุปกรณ์ชื่อซ้ำ เช่น FCU-01 */
  tag?: string
```

ป้ายแยกอุปกรณ์ชื่อซ้ำ (เช่น FCU-01) — ไม่บังคับ

**บรรทัด 11–12**

```ts
  /** std = ฟอร์มมาตรฐาน (UPS/Battery/Chiller), trafo / mdb / hv = ฟอร์มตรวจสอบไฟฟ้า */
  form: FormType
```

ใช้แบบฟอร์มชนิดไหน

**บรรทัด 13–14**

```ts
  /** มีแถว Detail (Model / S/N) หรือไม่ */
  hasDetail: boolean
```

มีแถว Detail (Model / S/N) ให้แสดงไหม

**บรรทัด 15**

```ts
  model: string
```

รุ่น (Model)

**บรรทัด 16**

```ts
  sn: string
```

เลขเครื่อง (Serial Number)

**บรรทัด 17**

```ts
  location: string
```

ตำแหน่งติดตั้ง (ข้อความ)

**บรรทัด 18**

```ts
}
```

ปิดนิยาม

**บรรทัด 20**

```ts
export type InspectionFieldKind = 'status' | 'header' | 'options' | 'text' | 'ohm'
```

ชนิดของหัวข้อในแบบฟอร์ม: status (ติ๊ก ปกติ/ต้องปรับปรุง), header (หัวข้อใหญ่ ไม่มีช่องกรอก), options (ตัวเลือก), text (ช่องพิมพ์), ohm (ค่าความต้านทาน)

**บรรทัด 22**

```ts
/** หัวข้อในฟอร์มตรวจสอบไฟฟ้า */
```

คอมเมนต์

**บรรทัด 23**

```ts
export interface InspectionField {
```

เริ่มนิยามหัวข้อ 1 ข้อในแบบฟอร์ม

**บรรทัด 24**

```ts
  k: string
```

k — รหัสหัวข้อ (ใช้เป็นชื่อช่องตอนเก็บค่า)

**บรรทัด 25**

```ts
  label: string
```

label — ชื่อหัวข้อที่แสดง

**บรรทัด 26**

```ts
  kind: InspectionFieldKind
```

kind — ชนิดหัวข้อ

**บรรทัด 27–28**

```ts
  /** ระดับย่อหน้า 0 / 1 / 2 */
  level?: number
```

ระดับย่อหน้า (0 / 1 / 2) ใช้จัดหัวข้อย่อยให้เยื้องเข้าไป

**บรรทัด 29**

```ts
  opts?: string[]
```

รายการตัวเลือก (สำหรับชนิด options)

**บรรทัด 30–31**

```ts
  /** มีตัวเลือก "อื่นๆ" + ช่องกรอก */
  other?: boolean
```

มีตัวเลือก "อื่นๆ" พร้อมช่องพิมพ์ไหม

**บรรทัด 32–33**

```ts
  /** แสดงตัวเลือกเป็น 2 คอลัมน์ */
  cols?: number
```

แสดงตัวเลือกเป็น 2 คอลัมน์ไหม

**บรรทัด 34–35**

```ts
  /** มีช่องติ๊ก "มีอุปกรณ์" ท้ายชื่อหัวข้อ */
  installed?: boolean
```

มีช่องติ๊ก "มีอุปกรณ์" ท้ายชื่อหัวข้อไหม

**บรรทัด 36–37**

```ts
  /** มีช่องกรอกข้อความท้ายชื่อหัวข้อ (ใช้คู่กับ installed) */
  otherText?: boolean
```

มีช่องพิมพ์ข้อความท้ายชื่อหัวข้อไหม

**บรรทัด 38**

```ts
}
```

ปิดนิยาม

**บรรทัด 40**

```ts
/** ค่าที่กรอกในแต่ละหัวข้อของฟอร์มตรวจสอบ */
```

คอมเมนต์

**บรรทัด 41**

```ts
export interface InspectionValue {
```

เริ่มนิยาม "ค่าที่กรอก" ในหัวข้อ 1 ข้อ

**บรรทัด 42**

```ts
  status?: "" | "ปกติ" | "ต้องปรับปรุง";
```

ผลการตรวจ: ว่าง / "ปกติ" / "ต้องปรับปรุง"

**บรรทัด 43**

```ts
  text?: string;
```

ข้อความที่พิมพ์

**บรรทัด 44**

```ts
  checked?: string[];
```

ตัวเลือกที่ติ๊กไว้ (ได้หลายตัว)

**บรรทัด 45**

```ts
  otherText?: string;
```

ข้อความในช่อง "อื่นๆ"

**บรรทัด 46**

```ts
  installed?: boolean;
```

ติ๊ก "มีอุปกรณ์" ไว้ไหม

**บรรทัด 47**

```ts
}
```

ปิดนิยาม
