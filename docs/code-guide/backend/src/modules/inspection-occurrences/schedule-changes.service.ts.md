# `backend/src/modules/inspection-occurrences/schedule-changes.service.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-occurrences/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/schedule-changes.service.ts`](../../../../../../backend/src/modules/inspection-occurrences/schedule-changes.service.ts) · 204 บรรทัด

## ไฟล์นี้ทำอะไร

กฎของคำขอเลื่อน / ข้ามรอบ: ยื่นได้เฉพาะงานที่ยังค้าง, ห้ามซ้อนคำขอ, อนุมัติแล้วเลื่อนวัน หรือข้ามรอบ (และสร้างรอบถัดไป)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/auth/auth-user.ts`](../../common/auth/auth-user.ts.md) — `can`, `AuthUser`
- [`backend/src/common/enums/record-status.enum.ts`](../../common/enums/record-status.enum.ts.md) — `OPEN_RECORD_STATUSES`, `RecordStatus`
- [`backend/src/common/utils/date.util.ts`](../../common/utils/date.util.ts.md) — `isYmd`, `parseYmd`, `ymd`
- [`backend/src/database/prisma.service.ts`](../../database/prisma.service.ts.md) — `PrismaService`
- `../../generated/prisma/client.ts` — Prisma Client ที่สร้างอัตโนมัติจาก [`backend/prisma/schema.prisma`](../../../prisma/schema.prisma.md) — `Prisma`
- [`backend/src/modules/audit-logs/audit-logs.service.ts`](../audit-logs/audit-logs.service.ts.md) — `AuditLogsService`
- [`backend/src/modules/equipment/equipment.repository.ts`](../equipment/equipment.repository.ts.md) — `toDevice`
- [`backend/src/modules/outbox/outbox.service.ts`](../outbox/outbox.service.ts.md) — `OutboxService`
- [`backend/src/modules/inspection-occurrences/dto/schedule-change.dto.ts`](dto/schedule-change.dto.ts.md) — `CreateScheduleChangeDto`
- [`backend/src/modules/inspection-occurrences/record.mapper.ts`](record.mapper.ts.md) — `toScheduleChange`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/inspection-occurrences/inspection-occurrences.module.ts`](inspection-occurrences.module.ts.md)
- [`backend/src/modules/inspection-occurrences/schedule-changes.controller.ts`](schedule-changes.controller.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `ScheduleChangesService`

Service / Provider · export · [บรรทัด 32](../../../../../../backend/src/modules/inspection-occurrences/schedule-changes.service.ts#L32)

```ts
export class ScheduleChangesService
```

คำขอเลื่อน / ข้ามรอบตรวจ (open-questions ข้อ 5): ช่างส่งคำขอพร้อมเหตุผล → Admin อนุมัติ / ปฏิเสธ
- ยื่นได้เฉพาะรายการที่ รอดำเนินการ / กำลังดำเนินการ และมีคำขอรออนุมัติได้ทีละ 1 รายการ
- ผู้มีสิทธิ์อนุมัติยื่นเอง = อนุมัติทันที
- อนุมัติเลื่อน → เปลี่ยนวันที่ของรายการ (รอบถัดไปยังนับจากวันที่ตามรอบเดิม)
- อนุมัติข้าม → สถานะ ข้ามรอบ แล้วสร้างรอบถัดไป (ถ้าตั้งรอบไว้)

#### `ScheduleChangesService.listForRequest`

method · [บรรทัด 41](../../../../../../backend/src/modules/inspection-occurrences/schedule-changes.service.ts#L41)

```ts
async listForRequest(requestId: string)
```

คำขอทั้งหมดของรายการ (ใหม่ก่อน)

#### `ScheduleChangesService.list`

method · [บรรทัด 51](../../../../../../backend/src/modules/inspection-occurrences/schedule-changes.service.ts#L51)

```ts
async list(status?: 'PENDING' | 'APPROVED' | 'REJECTED')
```

คำขอทุกรายการ (?status=) พร้อมอุปกรณ์ — หน้ารออนุมัติ

#### `ScheduleChangesService.create`

method · [บรรทัด 65](../../../../../../backend/src/modules/inspection-occurrences/schedule-changes.service.ts#L65)

```ts
async create(requestId: string, dto: CreateScheduleChangeDto, actor: AuthUser)
```

#### `ScheduleChangesService.review`

method · [บรรทัด 121](../../../../../../backend/src/modules/inspection-occurrences/schedule-changes.service.ts#L121)

```ts
async review( id: string, result: 'APPROVED' | 'REJECTED', note: string, actor: AuthUser, )
```

อนุมัติ / ปฏิเสธ

#### `ScheduleChangesService.apply`

method · [บรรทัด 158](../../../../../../backend/src/modules/inspection-occurrences/schedule-changes.service.ts#L158)

```ts
private async apply( tx: Prisma.TransactionClient, id: string, result: 'APPROVED' | 'REJECTED', note: string, actor: AuthUser, )
```

บันทึกผลการพิจารณา + ปรับรายการ (ใน transaction)
