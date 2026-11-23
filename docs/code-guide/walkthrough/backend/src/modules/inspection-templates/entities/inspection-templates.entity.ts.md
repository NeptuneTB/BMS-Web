# `backend/src/modules/inspection-templates/entities/inspection-templates.entity.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/inspection-templates/entities/inspection-templates.entity.ts`](../../../../../../../../backend/src/modules/inspection-templates/entities/inspection-templates.entity.ts) · [กลับหน้ารวม](../../../../../README.md)

## ภาพรวม

รูปร่างข้อมูลของ "แม่แบบ Checklist" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10**

```ts
/** แม่แบบการตรวจ */
```

คอมเมนต์: แม่แบบการตรวจ

**บรรทัด 11**

```ts
export interface InspectionTemplatesEntity {
```

เริ่มประกาศ รูปร่างข้อมูล InspectionTemplatesEntity (รูปร่างข้อมูล) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 12**

```ts
  id: string;
```

id — รหัส (ข้อความ)

**บรรทัด 13**

```ts
  code: string;
```

code — รหัสที่คนใช้เรียก (ข้อความ)

**บรรทัด 14**

```ts
  name: string;
```

name — ชื่อ (ข้อความ)

**บรรทัด 15**

```ts
  equipmentTypeId?: string;
```

equipmentTypeId — ช่อง equipmentTypeId (ข้อความ, ไม่บังคับ)

**บรรทัด 16**

```ts
  version: number;
```

version — เวอร์ชัน (ตัวเลข)

**บรรทัด 17**

```ts
  items: unknown[]; // InspectionTemplateItem
```

items — รายการหัวข้อ (รายการข้อมูลใดก็ได้) — InspectionTemplateItem

**บรรทัด 18**

```ts
  createdAt: Date;
```

createdAt — เวลาที่สร้าง (วันเวลา)

**บรรทัด 19**

```ts
  updatedAt: Date;
```

updatedAt — เวลาที่แก้ไขล่าสุด (วันเวลา)

**บรรทัด 20**

```ts
}
```

ปิด class / รูปร่างข้อมูล
