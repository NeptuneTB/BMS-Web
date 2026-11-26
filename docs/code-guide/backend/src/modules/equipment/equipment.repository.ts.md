# `backend/src/modules/equipment/equipment.repository.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/equipment/`](README.md) · ไฟล์จริง: [`backend/src/modules/equipment/equipment.repository.ts`](../../../../../../backend/src/modules/equipment/equipment.repository.ts) · 48 บรรทัด

## ไฟล์นี้ทำอะไร

อ่าน / แก้ข้อมูลอุปกรณ์ในฐานข้อมูล และแปลงเป็นรูปแบบที่หน้าเว็บใช้

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/database/prisma.service.ts`](../../database/prisma.service.ts.md) — `PrismaService`
- `../../generated/prisma/client.ts` — Prisma Client ที่สร้างอัตโนมัติจาก [`backend/prisma/schema.prisma`](../../../prisma/schema.prisma.md) — `EquipmentRow`
- [`backend/src/modules/equipment/entities/equipment.entity.ts`](entities/equipment.entity.ts.md) — `Equipment`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/dashboard/dashboard.service.ts`](../dashboard/dashboard.service.ts.md)
- [`backend/src/modules/equipment/equipment.module.ts`](equipment.module.ts.md)
- [`backend/src/modules/equipment/equipment.service.ts`](equipment.service.ts.md)
- [`backend/src/modules/inspection-occurrences/record.mapper.ts`](../inspection-occurrences/record.mapper.ts.md)
- [`backend/src/modules/inspection-occurrences/records.service.ts`](../inspection-occurrences/records.service.ts.md)
- [`backend/src/modules/inspection-occurrences/schedule-changes.service.ts`](../inspection-occurrences/schedule-changes.service.ts.md)
- [`backend/src/modules/notifications/notifications.service.ts`](../notifications/notifications.service.ts.md)
- [`backend/src/modules/work-orders/work-order.mapper.ts`](../work-orders/work-order.mapper.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `toDevice`

ฟังก์ชัน · export · [บรรทัด 7](../../../../../../backend/src/modules/equipment/equipment.repository.ts#L7)

```ts
export function toDevice(r: EquipmentRow): Equipment
```

แปลงแถวในฐานข้อมูลเป็นรูปแบบที่หน้าเว็บใช้ (Device)

### `EquipmentRepository`

Service / Provider · export · [บรรทัด 22](../../../../../../backend/src/modules/equipment/equipment.repository.ts#L22)

```ts
export class EquipmentRepository
```

อ่าน/เขียน อุปกรณ์ ผ่าน Prisma

#### `EquipmentRepository.findMany`

method · [บรรทัด 26](../../../../../../backend/src/modules/equipment/equipment.repository.ts#L26)

```ts
async findMany(cat?: Equipment['cat'])
```

#### `EquipmentRepository.findById`

method · [บรรทัด 34](../../../../../../backend/src/modules/equipment/equipment.repository.ts#L34)

```ts
async findById(id: string)
```

#### `EquipmentRepository.update`

method · [บรรทัด 39](../../../../../../backend/src/modules/equipment/equipment.repository.ts#L39)

```ts
async update( id: string, data: Partial<Pick<Equipment, 'model' | 'sn' | 'location'>>, )
```
