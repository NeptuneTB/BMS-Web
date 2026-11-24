# `backend/src/modules/equipment/entities/inspection-form.entity.ts`

> [หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/equipment/entities/`](README.md) · ไฟล์จริง: [`backend/src/modules/equipment/entities/inspection-form.entity.ts`](../../../../../../../backend/src/modules/equipment/entities/inspection-form.entity.ts)

## ไฟล์นี้ทำอะไร

รูปร่างข้อมูลหัวข้อในแบบฟอร์มตรวจไฟฟ้า

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/equipment/data/forms/form-hv.data.ts`](../data/forms/form-hv.data.ts.md)
- [`backend/src/modules/equipment/data/forms/form-mdb.data.ts`](../data/forms/form-mdb.data.ts.md)
- [`backend/src/modules/equipment/data/forms/form-trafo.data.ts`](../data/forms/form-trafo.data.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** ชนิดช่องในฟอร์มตรวจสอบไฟฟ้า */
```

คอมเมนต์: ชนิดช่องในฟอร์มตรวจสอบไฟฟ้า

**บรรทัด 2**

```ts
export type InspectionFieldKind = 'status' | 'header' | 'options' | 'text' | 'ohm';
```

ชนิดของหัวข้อ: status (ติ๊ก ปกติ/ต้องปรับปรุง), header (หัวข้อใหญ่), options (ตัวเลือก), text (ช่องพิมพ์), ohm (ค่าความต้านทาน)

**บรรทัด 4**

```ts
/** หัวข้อตรวจสอบ 1 แถว */
```

คอมเมนต์: หัวข้อตรวจสอบ 1 แถว

**บรรทัด 5**

```ts
export interface InspectionField {
```

เริ่มประกาศ รูปร่างข้อมูล InspectionField และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 6**

```ts
  k: string;
```

k — รหัสหัวข้อ (ข้อความ)

**บรรทัด 7**

```ts
  label: string;
```

label — ชื่อที่แสดง (ข้อความ)

**บรรทัด 8**

```ts
  kind: InspectionFieldKind;
```

kind — ชนิด (ชนิด InspectionFieldKind)

**บรรทัด 9**

```ts
  level?: number; // ย่อหน้า
```

level — ระดับย่อหน้า (ตัวเลข, ไม่บังคับ) — ย่อหน้า

**บรรทัด 10**

```ts
  opts?: string[];
```

opts — ตัวเลือก (รายการข้อความ, ไม่บังคับ)

**บรรทัด 11**

```ts
  other?: boolean; // มีช่อง "อื่น ๆ"
```

other — มีตัวเลือกอื่นๆ ไหม (จริง/เท็จ, ไม่บังคับ) — มีช่อง "อื่น ๆ"

**บรรทัด 12**

```ts
  cols?: number;
```

cols — จำนวนคอลัมน์ของตัวเลือก (ตัวเลข, ไม่บังคับ)

**บรรทัด 13**

```ts
}
```

ปิด class / รูปร่างข้อมูล
