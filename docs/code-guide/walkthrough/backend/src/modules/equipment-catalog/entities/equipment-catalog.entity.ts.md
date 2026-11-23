# `backend/src/modules/equipment-catalog/entities/equipment-catalog.entity.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/equipment-catalog/entities/equipment-catalog.entity.ts`](../../../../../../../../backend/src/modules/equipment-catalog/entities/equipment-catalog.entity.ts) · [กลับหน้ารวม](../../../../../README.md)

## ภาพรวม

รูปร่างข้อมูลของ "ข้อมูลอ้างอิงของอุปกรณ์ (หมวด / ชนิด / รุ่น)" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (10 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 11**

```ts
/** ข้อมูลอ้างอิงอุปกรณ์ */
```

คอมเมนต์: ข้อมูลอ้างอิงอุปกรณ์

**บรรทัด 12**

```ts
export interface EquipmentCatalogEntity {
```

เริ่มประกาศ รูปร่างข้อมูล EquipmentCatalogEntity (รูปร่างข้อมูล) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 13**

```ts
  id: string;
```

id — รหัส (ข้อความ)

**บรรทัด 14**

```ts
  kind: 'category' | 'type' | 'manufacturer' | 'model';
```

kind — ชนิด (เลือกได้: 'category' | 'type' | 'manufacturer' | 'model')

**บรรทัด 15**

```ts
  parentId?: string;
```

parentId — รหัสหมวดแม่ (ข้อความ, ไม่บังคับ)

**บรรทัด 16**

```ts
  name: string;
```

name — ชื่อ (ข้อความ)

**บรรทัด 17**

```ts
  createdAt: Date;
```

createdAt — เวลาที่สร้าง (วันเวลา)

**บรรทัด 18**

```ts
  updatedAt: Date;
```

updatedAt — เวลาที่แก้ไขล่าสุด (วันเวลา)

**บรรทัด 19**

```ts
}
```

ปิด class / รูปร่างข้อมูล
