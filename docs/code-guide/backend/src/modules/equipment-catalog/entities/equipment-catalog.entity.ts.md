# `backend/src/modules/equipment-catalog/entities/equipment-catalog.entity.ts`

> [หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/equipment-catalog/entities/`](README.md) · ไฟล์จริง: [`backend/src/modules/equipment-catalog/entities/equipment-catalog.entity.ts`](../../../../../../../backend/src/modules/equipment-catalog/entities/equipment-catalog.entity.ts)

## ไฟล์นี้ทำอะไร

รูปร่างข้อมูลของ "ข้อมูลอ้างอิงของอุปกรณ์ (หมวด / ชนิด / รุ่น)" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** ข้อมูลอ้างอิงอุปกรณ์ */
```

คอมเมนต์: ข้อมูลอ้างอิงอุปกรณ์

**บรรทัด 2**

```ts
export interface EquipmentCatalogEntity {
```

เริ่มประกาศ รูปร่างข้อมูล EquipmentCatalogEntity (รูปร่างข้อมูล) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 3**

```ts
  id: string;
```

id — รหัส (ข้อความ)

**บรรทัด 4**

```ts
  kind: 'category' | 'type' | 'manufacturer' | 'model';
```

kind — ชนิด (เลือกได้: 'category' | 'type' | 'manufacturer' | 'model')

**บรรทัด 5**

```ts
  parentId?: string;
```

parentId — รหัสหมวดแม่ (ข้อความ, ไม่บังคับ)

**บรรทัด 6**

```ts
  name: string;
```

name — ชื่อ (ข้อความ)

**บรรทัด 7**

```ts
  createdAt: Date;
```

createdAt — เวลาที่สร้าง (วันเวลา)

**บรรทัด 8**

```ts
  updatedAt: Date;
```

updatedAt — เวลาที่แก้ไขล่าสุด (วันเวลา)

**บรรทัด 9**

```ts
}
```

ปิด class / รูปร่างข้อมูล
