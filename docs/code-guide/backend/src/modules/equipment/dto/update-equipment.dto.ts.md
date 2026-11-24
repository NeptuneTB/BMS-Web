# `backend/src/modules/equipment/dto/update-equipment.dto.ts`

> [หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/equipment/dto/`](README.md) · ไฟล์จริง: [`backend/src/modules/equipment/dto/update-equipment.dto.ts`](../../../../../../../backend/src/modules/equipment/dto/update-equipment.dto.ts)

## ไฟล์นี้ทำอะไร

แบบฟอร์มข้อมูล (DTO) ของ "อุปกรณ์" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/equipment/equipment.controller.ts`](../equipment.controller.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** แก้ไขรายละเอียดอุปกรณ์ */
```

คอมเมนต์: แก้ไขรายละเอียดอุปกรณ์

**บรรทัด 2**

```ts
export class UpdateEquipmentDto {
```

เริ่มประกาศ class UpdateEquipmentDto (แบบฟอร์มข้อมูล) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 3**

```ts
  model?: string;
```

model — รุ่น (ข้อความ, ไม่บังคับ)

**บรรทัด 4**

```ts
  sn?: string;
```

sn — เลขเครื่อง (S/N) (ข้อความ, ไม่บังคับ)

**บรรทัด 5**

```ts
  location?: string;
```

location — ตำแหน่ง (ข้อความ, ไม่บังคับ)

**บรรทัด 6**

```ts
}
```

ปิด class / รูปร่างข้อมูล
