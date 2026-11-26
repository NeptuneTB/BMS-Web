# `backend/src/modules/inspection-occurrences/records.service.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-occurrences/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/records.service.ts`](../../../../../../backend/src/modules/inspection-occurrences/records.service.ts) · 550 บรรทัด

## ไฟล์นี้ทำอะไร

กฎของ Request: ใครแก้ / เปลี่ยนสถานะอะไรได้, ช่างส่งงานเป็น "รอการยืนยัน" แล้ว Admin ยืนยัน / ส่งกลับ, ตรวจฟอร์มไฟฟ้า, ตั้งรอบตรวจ, เขียน event ลง outbox

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/auth/auth-user.ts`](../../common/auth/auth-user.ts.md) — `can`, `AuthUser`
- [`backend/src/common/enums/record-status.enum.ts`](../../common/enums/record-status.enum.ts.md) — `CLOSED_ROUND_STATUSES`, `OPEN_RECORD_STATUSES`, `RecordStatus`
- [`backend/src/common/enums/recurrence.enum.ts`](../../common/enums/recurrence.enum.ts.md) — `RecurrenceUnit`
- [`backend/src/common/utils/date.util.ts`](../../common/utils/date.util.ts.md) — `isYmd`, `parseYmd`, `todayStr`, `ymd`
- [`backend/src/database/prisma.service.ts`](../../database/prisma.service.ts.md) — `PrismaService`
- [`backend/src/modules/equipment/equipment.repository.ts`](../equipment/equipment.repository.ts.md) — `toDevice`, `EquipmentRepository`
- [`backend/src/modules/outbox/outbox.service.ts`](../outbox/outbox.service.ts.md) — `OutboxService`
- `../../generated/prisma/client.ts` — Prisma Client ที่สร้างอัตโนมัติจาก [`backend/prisma/schema.prisma`](../../../prisma/schema.prisma.md) — `Prisma`
- [`backend/src/integrations/file-storage/file-storage.interface.ts`](../../integrations/file-storage/file-storage.interface.ts.md) — `FILE_STORAGE`, `FileStorageService`
- [`backend/src/modules/audit-logs/audit-logs.service.ts`](../audit-logs/audit-logs.service.ts.md) — `AuditLogsService`
- [`backend/src/modules/inspection-occurrences/auto-confirm.service.ts`](auto-confirm.service.ts.md) — `AutoConfirmService`
- [`backend/src/modules/inspection-occurrences/dto/create-record.dto.ts`](dto/create-record.dto.ts.md) — `CreateRecordDto`
- [`backend/src/modules/inspection-occurrences/dto/update-record.dto.ts`](dto/update-record.dto.ts.md) — `SignatureBlockDto`, `UpdateRequestSectionDto`
- [`backend/src/modules/inspection-occurrences/entities/record.entity.ts`](entities/record.entity.ts.md) — `MaintenanceRecord`, `NotificationItem`
- [`backend/src/modules/inspection-occurrences/record.mapper.ts`](record.mapper.ts.md) — `emptySig`, `toRecord`, `toSummary`
- [`backend/src/modules/inspection-occurrences/records.repository.ts`](records.repository.ts.md) — `RecordsRepository`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`, `node:crypto`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/inspection-occurrences/calendar.service.ts`](calendar.service.ts.md)
- [`backend/src/modules/inspection-occurrences/inspection-occurrences.module.ts`](inspection-occurrences.module.ts.md)
- [`backend/src/modules/inspection-occurrences/my-requests.controller.ts`](my-requests.controller.ts.md)
- [`backend/src/modules/inspection-occurrences/records.controller.ts`](records.controller.ts.md)
- [`backend/src/modules/inspection-occurrences/tests/records.service.spec.ts`](tests/records.service.spec.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `RecordsService`

Service / Provider · export · [บรรทัด 57](../../../../../../backend/src/modules/inspection-occurrences/records.service.ts#L57)

```ts
export class RecordsService
```

Request / งานตรวจ (เดิม records ใน mockup) — สถานะ "รอการยืนยัน" ดู README หัวข้อ Request

#### `RecordsService.findAll`

method · [บรรทัด 72](../../../../../../backend/src/modules/inspection-occurrences/records.service.ts#L72)

```ts
async findAll(filter: { deviceId?: string; cat?: string; createdById?: string; })
```

รายการ All Requests (?deviceId=&cat=) เรียงตามวันที่

#### `RecordsService.findOne`

method · [บรรทัด 86](../../../../../../backend/src/modules/inspection-occurrences/records.service.ts#L86)

```ts
async findOne(id: string): Promise<MaintenanceRecord>
```

#### `RecordsService.findNearest`

method · [บรรทัด 94](../../../../../../backend/src/modules/inspection-occurrences/records.service.ts#L94)

```ts
async findNearest(deviceId: string): Promise<MaintenanceRecord | null>
```

รายการที่ใกล้วันนี้ที่สุดของอุปกรณ์ (ห่างเท่ากันเลือกอันที่ผ่านมาแล้ว)

#### `RecordsService.summaries`

method · [บรรทัด 110](../../../../../../backend/src/modules/inspection-occurrences/records.service.ts#L110)

```ts
async summaries(where: Prisma.MaintenanceRequestWhereInput)
```

รายการแบบย่อ (My Request / ปฏิทิน)

#### `RecordsService.upcoming`

method · [บรรทัด 116](../../../../../../backend/src/modules/inspection-occurrences/records.service.ts#L116)

```ts
async upcoming(user: AuthUser): Promise<NotificationItem[]>
```

งานที่ยังไม่เสร็จภายใน 30 วันข้างหน้า (Home) — ผู้มีสิทธิ์ยืนยันเห็นงาน รอการยืนยัน ด้วย (ขึ้นก่อน)

#### `RecordsService.exportJson`

method · [บรรทัด 143](../../../../../../backend/src/modules/inspection-occurrences/records.service.ts#L143)

```ts
async exportJson(id: string)
```

ไฟล์ JSON ของรายการ + อุปกรณ์ (Export)

#### `RecordsService.create`

method · [บรรทัด 150](../../../../../../backend/src/modules/inspection-occurrences/records.service.ts#L150)

```ts
async create(dto: CreateRecordDto, actor: AuthUser)
```

เพิ่มรายการ — คืน { id }

#### `RecordsService.duplicate`

method · [บรรทัด 187](../../../../../../backend/src/modules/inspection-occurrences/records.service.ts#L187)

```ts
async duplicate(id: string, date: string, actor: AuthUser)
```

Duplicate เป็นวันใหม่ — คัดลอกข้อมูลส่วน Request (ไม่คัดลอกผลตรวจ / ลายเซ็น / ไฟล์แนบ)

#### `RecordsService.updateRequestSection`

method · [บรรทัด 204](../../../../../../backend/src/modules/inspection-occurrences/records.service.ts#L204)

```ts
async updateRequestSection( id: string, dto: UpdateRequestSectionDto, actor: AuthUser, )
```

Edit ส่วน Request (วันที่ / สถานะ / Service / Location / Description / ยืนยันอัตโนมัติ)

#### `RecordsService.updateInspection`

method · [บรรทัด 277](../../../../../../backend/src/modules/inspection-occurrences/records.service.ts#L277)

```ts
async updateInspection(id: string, data: unknown, actor: AuthUser)
```

Edit ส่วน Inspection (ผลตรวจฟอร์มไฟฟ้า)

#### `RecordsService.updateSignature`

method · [บรรทัด 291](../../../../../../backend/src/modules/inspection-occurrences/records.service.ts#L291)

```ts
async updateSignature( id: string, section: 'service' | 'customer', dto: SignatureBlockDto, actor: AuthUser, )
```

Edit ส่วน Service Person / Customer (ชื่อ / บริษัท / ลายเซ็น / วันที่)

#### `RecordsService.markCompleted`

method · [บรรทัด 318](../../../../../../backend/src/modules/inspection-occurrences/records.service.ts#L318)

```ts
async markCompleted(id: string, actor: AuthUser)
```

Mark as Completed — Admin ปิดงานเป็น เสร็จสิ้น ได้ทันที

#### `RecordsService.submit`

method · [บรรทัด 331](../../../../../../backend/src/modules/inspection-occurrences/records.service.ts#L331)

```ts
async submit(id: string, actor: AuthUser)
```

ช่างส่งงาน -> รอการยืนยัน (เริ่มนับเวลายืนยันอัตโนมัติ)

#### `RecordsService.confirm`

method · [บรรทัด 350](../../../../../../backend/src/modules/inspection-occurrences/records.service.ts#L350)

```ts
async confirm(id: string, actor: AuthUser)
```

Admin ยืนยันงาน -> เสร็จสิ้น

#### `RecordsService.reject`

method · [บรรทัด 364](../../../../../../backend/src/modules/inspection-occurrences/records.service.ts#L364)

```ts
async reject(id: string, note: string | undefined, actor: AuthUser)
```

Admin ส่งงานกลับให้ช่างแก้ -> กำลังดำเนินการ

#### `RecordsService.remove`

method · [บรรทัด 379](../../../../../../backend/src/modules/inspection-occurrences/records.service.ts#L379)

```ts
async remove(id: string, actor: AuthUser)
```

ลบรายการ + ไฟล์แนบบน NAS

#### `RecordsService.statusChange`

method · [บรรทัด 404](../../../../../../backend/src/modules/inspection-occurrences/records.service.ts#L404)

```ts
statusChange( from: RecordStatus, to: RecordStatus, actor: AuthUser, ): Prisma.MaintenanceRequestUncheckedUpdateManyInput
```

ข้อมูลที่ต้องเปลี่ยนเมื่อสถานะเปลี่ยน (กฎเดียวกับ applyStatus ของข้อมูลจำลอง)

#### `RecordsService.emitStatusEvents`

method · [บรรทัด 467](../../../../../../backend/src/modules/inspection-occurrences/records.service.ts#L467)

```ts
private async emitStatusEvents( tx: Prisma.TransactionClient, id: string, to: RecordStatus, actor: AuthUser, )
```

event ต่อเนื่องหลังเปลี่ยนสถานะ (เขียนใน transaction เดียวกัน)

#### `RecordsService.validateInspection`

method · [บรรทัด 490](../../../../../../backend/src/modules/inspection-occurrences/records.service.ts#L490)

```ts
validateInspection(data: unknown): Prisma.InputJsonObject
```

ผลตรวจ: { [รหัสหัวข้อ]: { status?, text?, checked?, otherText?, installed? } } ขนาดรวมไม่เกิน 100 KB

### `seriesFields`

ฟังก์ชัน · export · [บรรทัด 520](../../../../../../backend/src/modules/inspection-occurrences/records.service.ts#L520)

```ts
export function seriesFields( date: Date, unit: RecurrenceUnit | null | undefined, interval: number | null | undefined, ): { recurrenceUnit: RecurrenceUnit | null; recurrenceInterval: number | null; seriesId: string | n…
```

ข้อมูลชุดรอบตรวจของรายการแรกในชุด (ไม่มีรอบ = ล้างค่า)
