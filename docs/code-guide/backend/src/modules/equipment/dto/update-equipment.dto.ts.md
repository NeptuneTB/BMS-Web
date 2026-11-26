# `backend/src/modules/equipment/dto/update-equipment.dto.ts`

[หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/equipment/dto/`](README.md) · ไฟล์จริง: [`backend/src/modules/equipment/dto/update-equipment.dto.ts`](../../../../../../../backend/src/modules/equipment/dto/update-equipment.dto.ts) · 41 บรรทัด

## ไฟล์นี้ทำอะไร

แบบฟอร์มแก้ไขอุปกรณ์: Model / S/N / ตำแหน่ง พร้อมกฎความยาวและรูปแบบ

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`packages/shared/src/index.ts`](../../../../../packages/shared/src/index.ts.md) — `L`, `SN_RE`

**ใช้ไลบรารีภายนอก:** `class-validator`, `class-transformer`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/equipment/equipment.controller.ts`](../equipment.controller.ts.md)
- [`backend/src/modules/equipment/equipment.service.ts`](../equipment.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `trim`

ฟังก์ชัน · [บรรทัด 11](../../../../../../../backend/src/modules/equipment/dto/update-equipment.dto.ts#L11)

```ts
const trim = ({ value }: { value: unknown }) =>
```

### `UpdateEquipmentDto`

Class · export · [บรรทัด 18](../../../../../../../backend/src/modules/equipment/dto/update-equipment.dto.ts#L18)

```ts
export class UpdateEquipmentDto
```

แก้ไขรายละเอียดอุปกรณ์ — แก้ได้แค่ Model / S/N / ตำแหน่ง (รหัส / ชื่อ / หมวด ล็อกไว้)
ขีดจำกัดใช้ค่าเดียวกับหน้าเว็บ (EQUIPMENT_LIMITS ใน @bms/shared)
