# `backend/src/modules/equipment/entities/inspection-form.entity.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/equipment/entities/inspection-form.entity.ts`](../../../../../../../../backend/src/modules/equipment/entities/inspection-form.entity.ts) · [กลับหน้ารวม](../../../../../README.md)

## ภาพรวม

รูปร่างข้อมูลหัวข้อในแบบฟอร์มตรวจไฟฟ้า

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (12 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 13**

```ts
/** ชนิดช่องในฟอร์มตรวจสอบไฟฟ้า */
```

คอมเมนต์: ชนิดช่องในฟอร์มตรวจสอบไฟฟ้า

**บรรทัด 14**

```ts
export type InspectionFieldKind = 'status' | 'header' | 'options' | 'text' | 'ohm';
```

ชนิดของหัวข้อ: status (ติ๊ก ปกติ/ต้องปรับปรุง), header (หัวข้อใหญ่), options (ตัวเลือก), text (ช่องพิมพ์), ohm (ค่าความต้านทาน)

**บรรทัด 16**

```ts
/** หัวข้อตรวจสอบ 1 แถว */
```

คอมเมนต์: หัวข้อตรวจสอบ 1 แถว

**บรรทัด 17**

```ts
export interface InspectionField {
```

เริ่มประกาศ รูปร่างข้อมูล InspectionField และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 18**

```ts
  k: string;
```

k — รหัสหัวข้อ (ข้อความ)

**บรรทัด 19**

```ts
  label: string;
```

label — ชื่อที่แสดง (ข้อความ)

**บรรทัด 20**

```ts
  kind: InspectionFieldKind;
```

kind — ชนิด (ชนิด InspectionFieldKind)

**บรรทัด 21**

```ts
  level?: number; // ย่อหน้า
```

level — ระดับย่อหน้า (ตัวเลข, ไม่บังคับ) — ย่อหน้า

**บรรทัด 22**

```ts
  opts?: string[];
```

opts — ตัวเลือก (รายการข้อความ, ไม่บังคับ)

**บรรทัด 23**

```ts
  other?: boolean; // มีช่อง "อื่น ๆ"
```

other — มีตัวเลือกอื่นๆ ไหม (จริง/เท็จ, ไม่บังคับ) — มีช่อง "อื่น ๆ"

**บรรทัด 24**

```ts
  cols?: number;
```

cols — จำนวนคอลัมน์ของตัวเลือก (ตัวเลข, ไม่บังคับ)

**บรรทัด 25**

```ts
}
```

ปิด class / รูปร่างข้อมูล
