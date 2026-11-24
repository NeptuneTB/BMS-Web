# `backend/src/modules/inspection-templates/entities/inspection-templates.entity.ts`

> [หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-templates/entities/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-templates/entities/inspection-templates.entity.ts`](../../../../../../../backend/src/modules/inspection-templates/entities/inspection-templates.entity.ts)

## ไฟล์นี้ทำอะไร

รูปร่างข้อมูลของ "แม่แบบ Checklist" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** แม่แบบการตรวจ */
```

คอมเมนต์: แม่แบบการตรวจ

**บรรทัด 2**

```ts
export interface InspectionTemplatesEntity {
```

เริ่มประกาศ รูปร่างข้อมูล InspectionTemplatesEntity (รูปร่างข้อมูล) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 3**

```ts
  id: string;
```

id — รหัส (ข้อความ)

**บรรทัด 4**

```ts
  code: string;
```

code — รหัสที่คนใช้เรียก (ข้อความ)

**บรรทัด 5**

```ts
  name: string;
```

name — ชื่อ (ข้อความ)

**บรรทัด 6**

```ts
  equipmentTypeId?: string;
```

equipmentTypeId — ช่อง equipmentTypeId (ข้อความ, ไม่บังคับ)

**บรรทัด 7**

```ts
  version: number;
```

version — เวอร์ชัน (ตัวเลข)

**บรรทัด 8**

```ts
  items: unknown[]; // InspectionTemplateItem
```

items — รายการหัวข้อ (รายการข้อมูลใดก็ได้) — InspectionTemplateItem

**บรรทัด 9**

```ts
  createdAt: Date;
```

createdAt — เวลาที่สร้าง (วันเวลา)

**บรรทัด 10**

```ts
  updatedAt: Date;
```

updatedAt — เวลาที่แก้ไขล่าสุด (วันเวลา)

**บรรทัด 11**

```ts
}
```

ปิด class / รูปร่างข้อมูล
