# `backend/src/modules/inspection-occurrences/records.repository.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-occurrences/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/records.repository.ts`](../../../../../../backend/src/modules/inspection-occurrences/records.repository.ts) · 84 บรรทัด

## ไฟล์นี้ทำอะไร

อ่าน / เขียน Request ในฐานข้อมูล

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/database/prisma.service.ts`](../../database/prisma.service.ts.md) — `PrismaService`
- `../../generated/prisma/client.ts` — Prisma Client ที่สร้างอัตโนมัติจาก [`backend/prisma/schema.prisma`](../../../prisma/schema.prisma.md) — `Prisma`
- [`backend/src/modules/inspection-occurrences/record.mapper.ts`](record.mapper.ts.md) — `FULL_INCLUDE`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/inspection-occurrences/inspection-occurrences.module.ts`](inspection-occurrences.module.ts.md)
- [`backend/src/modules/inspection-occurrences/records.service.ts`](records.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `RecordsRepository`

Service / Provider · export · [บรรทัด 12](../../../../../../backend/src/modules/inspection-occurrences/records.repository.ts#L12)

```ts
export class RecordsRepository
```

อ่าน/เขียน Request ผ่าน Prisma

#### `RecordsRepository.findFull`

method · [บรรทัด 16](../../../../../../backend/src/modules/inspection-occurrences/records.repository.ts#L16)

```ts
findFull(where: Prisma.MaintenanceRequestWhereInput)
```

#### `RecordsRepository.findOneFull`

method · [บรรทัด 24](../../../../../../backend/src/modules/inspection-occurrences/records.repository.ts#L24)

```ts
findOneFull(id: string)
```

#### `RecordsRepository.findWithDevice`

method · [บรรทัด 31](../../../../../../backend/src/modules/inspection-occurrences/records.repository.ts#L31)

```ts
findWithDevice(where: Prisma.MaintenanceRequestWhereInput)
```

#### `RecordsRepository.findById`

method · [บรรทัด 39](../../../../../../backend/src/modules/inspection-occurrences/records.repository.ts#L39)

```ts
findById(id: string)
```

#### `RecordsRepository.findLastOnOrBefore`

method · [บรรทัด 44](../../../../../../backend/src/modules/inspection-occurrences/records.repository.ts#L44)

```ts
findLastOnOrBefore(deviceId: string, date: Date)
```

รายการล่าสุดที่วันที่ <= date / รายการแรกที่วันที่ > date (ใช้หา "ใกล้วันนี้ที่สุด")

#### `RecordsRepository.findFirstAfter`

method · [บรรทัด 51](../../../../../../backend/src/modules/inspection-occurrences/records.repository.ts#L51)

```ts
findFirstAfter(deviceId: string, date: Date)
```

#### `RecordsRepository.create`

method · [บรรทัด 59](../../../../../../backend/src/modules/inspection-occurrences/records.repository.ts#L59)

```ts
create(data: Prisma.MaintenanceRequestUncheckedCreateInput)
```

#### `RecordsRepository.update`

method · [บรรทัด 63](../../../../../../backend/src/modules/inspection-occurrences/records.repository.ts#L63)

```ts
update(id: string, data: Prisma.MaintenanceRequestUncheckedUpdateInput)
```

#### `RecordsRepository.updateIfStatus`

method · [บรรทัด 68](../../../../../../backend/src/modules/inspection-occurrences/records.repository.ts#L68)

```ts
async updateIfStatus( id: string, expected: Prisma.MaintenanceRequestWhereInput['status'], data: Prisma.MaintenanceRequestUncheckedUpdateManyInput, )
```

เปลี่ยนสถานะเฉพาะเมื่อสถานะปัจจุบันตรงกับที่คาด (กันชนกับการยืนยันอัตโนมัติ / คนอื่นกดพร้อมกัน) — คืนจำนวนแถวที่เปลี่ยน

#### `RecordsRepository.delete`

method · [บรรทัด 80](../../../../../../backend/src/modules/inspection-occurrences/records.repository.ts#L80)

```ts
delete(id: string)
```
