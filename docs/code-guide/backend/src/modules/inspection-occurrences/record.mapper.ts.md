# `backend/src/modules/inspection-occurrences/record.mapper.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-occurrences/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/record.mapper.ts`](../../../../../../backend/src/modules/inspection-occurrences/record.mapper.ts) · 134 บรรทัด

## ไฟล์นี้ทำอะไร

แปลงแถวในฐานข้อมูลเป็นรูปแบบที่หน้าเว็บใช้ (เวลาเป็นตัวเลข, ผู้ลงนาม, ไฟล์แนบ, รอบตรวจ)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/utils/date.util.ts`](../../common/utils/date.util.ts.md) — `ymd`
- `../../generated/prisma/client.ts` — Prisma Client ที่สร้างอัตโนมัติจาก [`backend/prisma/schema.prisma`](../../../prisma/schema.prisma.md) — `Attachment`, `EquipmentRow`, `MaintenanceRequest`, `ScheduleChangeRequest`, `User`, `WorkOrder`
- [`backend/src/modules/equipment/equipment.repository.ts`](../equipment/equipment.repository.ts.md) — `toDevice`
- [`backend/src/modules/inspection-occurrences/entities/record.entity.ts`](entities/record.entity.ts.md) — `AttachmentInfo`, `MaintenanceRecord`, `RecordSummary`, `ScheduleChangeInfo`, `SignatureBlock`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/inspection-occurrences/records.repository.ts`](records.repository.ts.md)
- [`backend/src/modules/inspection-occurrences/records.service.ts`](records.service.ts.md)
- [`backend/src/modules/inspection-occurrences/recurrence.service.ts`](recurrence.service.ts.md)
- [`backend/src/modules/inspection-occurrences/schedule-changes.service.ts`](schedule-changes.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `ScheduleChangeRow`

ชนิดข้อมูล (type) · export · [บรรทัด 20](../../../../../../backend/src/modules/inspection-occurrences/record.mapper.ts#L20)

```ts
export type ScheduleChangeRow = ScheduleChangeRequest & {
```

แถว Request พร้อมข้อมูลที่ต้อง join

### `RequestFull`

ชนิดข้อมูล (type) · export · [บรรทัด 23](../../../../../../backend/src/modules/inspection-occurrences/record.mapper.ts#L23)

```ts
export type RequestFull = MaintenanceRequest & {
```

### `RequestWithDevice`

ชนิดข้อมูล (type) · export · [บรรทัด 29](../../../../../../backend/src/modules/inspection-occurrences/record.mapper.ts#L29)

```ts
export type RequestWithDevice = MaintenanceRequest & { device: EquipmentRow };
```

### `FULL_INCLUDE`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 32](../../../../../../backend/src/modules/inspection-occurrences/record.mapper.ts#L32)

```ts
export const FULL_INCLUDE = {
```

include ของ Prisma สำหรับ RequestFull

### `ms`

ฟังก์ชัน · [บรรทัด 46](../../../../../../backend/src/modules/inspection-occurrences/record.mapper.ts#L46)

```ts
const ms = (d: Date | null) => (d ? d.getTime() : null);
```

### `emptySig`

ฟังก์ชัน · [บรรทัด 47](../../../../../../backend/src/modules/inspection-occurrences/record.mapper.ts#L47)

```ts
const emptySig = (): SignatureBlock => ({
```

### `sig`

ฟังก์ชัน · [บรรทัด 54](../../../../../../backend/src/modules/inspection-occurrences/record.mapper.ts#L54)

```ts
function sig(v: unknown): SignatureBlock
```

### `att`

ฟังก์ชัน · [บรรทัด 60](../../../../../../backend/src/modules/inspection-occurrences/record.mapper.ts#L60)

```ts
function att(a: Attachment): AttachmentInfo
```

### `toRecord`

ฟังก์ชัน · export · [บรรทัด 70](../../../../../../backend/src/modules/inspection-occurrences/record.mapper.ts#L70)

```ts
export function toRecord(r: RequestFull): MaintenanceRecord
```

แถว -> MaintenanceRecord (รูปแบบเดียวกับหน้าเว็บ)

### `toScheduleChange`

ฟังก์ชัน · export · [บรรทัด 104](../../../../../../backend/src/modules/inspection-occurrences/record.mapper.ts#L104)

```ts
export function toScheduleChange(c: ScheduleChangeRow): ScheduleChangeInfo
```

แถวคำขอเลื่อน / ข้ามรอบ -> รูปแบบหน้าเว็บ

### `toSummary`

ฟังก์ชัน · export · [บรรทัด 122](../../../../../../backend/src/modules/inspection-occurrences/record.mapper.ts#L122)

```ts
export function toSummary(r: RequestWithDevice): RecordSummary
```

แถว (+อุปกรณ์) -> รายการแบบย่อ
