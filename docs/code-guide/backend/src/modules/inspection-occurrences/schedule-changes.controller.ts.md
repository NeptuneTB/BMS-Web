# `backend/src/modules/inspection-occurrences/schedule-changes.controller.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-occurrences/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/schedule-changes.controller.ts`](../../../../../../backend/src/modules/inspection-occurrences/schedule-changes.controller.ts) · 76 บรรทัด

## ไฟล์นี้ทำอะไร

API คำขอเลื่อน / ข้ามรอบ: ช่างยื่นคำขอของรายการ, Admin ดูรายการคำขอทั้งหมดและอนุมัติ / ปฏิเสธ

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/auth/auth-user.ts`](../../common/auth/auth-user.ts.md) — `AuthUser`
- [`backend/src/common/decorators/current-user.decorator.ts`](../../common/decorators/current-user.decorator.ts.md) — `CurrentUser`
- [`backend/src/common/decorators/permissions.decorator.ts`](../../common/decorators/permissions.decorator.ts.md) — `RequirePermissions`
- [`backend/src/modules/inspection-occurrences/dto/schedule-change.dto.ts`](dto/schedule-change.dto.ts.md) — `CreateScheduleChangeDto`, `ReviewScheduleChangeDto`, `ScheduleChangeFilterDto`
- [`backend/src/modules/inspection-occurrences/schedule-changes.service.ts`](schedule-changes.service.ts.md) — `ScheduleChangesService`

**ใช้ไลบรารีภายนอก:** `@nestjs/swagger`, `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/inspection-occurrences/inspection-occurrences.module.ts`](inspection-occurrences.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `RecordScheduleChangesController`

Controller (รับคำขอ API) · export · [บรรทัด 22](../../../../../../backend/src/modules/inspection-occurrences/schedule-changes.controller.ts#L22)

```ts
export class RecordScheduleChangesController
```

คำขอเลื่อน / ข้ามรอบ ของรายการ

#### `RecordScheduleChangesController.list`

method · [บรรทัด 28](../../../../../../backend/src/modules/inspection-occurrences/schedule-changes.controller.ts#L28)

**API:** `GET /api/v1/records/:recordId/schedule-changes`

```ts
list(@Param('recordId', ParseUUIDPipe) recordId: string)
```

ประวัติคำขอของรายการ (ทุกบทบาท)

#### `RecordScheduleChangesController.create`

method · [บรรทัด 34](../../../../../../backend/src/modules/inspection-occurrences/schedule-changes.controller.ts#L34)

**API:** `POST /api/v1/records/:recordId/schedule-changes` — ต้องมีสิทธิ์ `schedule.request`, `schedule.review`

```ts
create( @Param('recordId', ParseUUIDPipe) recordId: string, @Body() dto: CreateScheduleChangeDto, @CurrentUser() user: AuthUser, )
```

ยื่นคำขอ (ผู้มีสิทธิ์อนุมัติยื่นเอง = อนุมัติทันที)

### `ScheduleChangesController`

Controller (รับคำขอ API) · export · [บรรทัด 46](../../../../../../backend/src/modules/inspection-occurrences/schedule-changes.controller.ts#L46)

```ts
export class ScheduleChangesController
```

รายการคำขอทั้งหมด + อนุมัติ / ปฏิเสธ

#### `ScheduleChangesController.list`

method · [บรรทัด 51](../../../../../../backend/src/modules/inspection-occurrences/schedule-changes.controller.ts#L51)

**API:** `GET /api/v1/schedule-changes`

```ts
list(@Query() q: ScheduleChangeFilterDto)
```

#### `ScheduleChangesController.approve`

method · [บรรทัด 56](../../../../../../backend/src/modules/inspection-occurrences/schedule-changes.controller.ts#L56)

**API:** `POST /api/v1/schedule-changes/:id/approve` — ต้องมีสิทธิ์ `schedule.review`

```ts
approve( @Param('id', ParseUUIDPipe) id: string, @Body() dto: ReviewScheduleChangeDto, @CurrentUser() user: AuthUser, )
```

#### `ScheduleChangesController.reject`

method · [บรรทัด 66](../../../../../../backend/src/modules/inspection-occurrences/schedule-changes.controller.ts#L66)

**API:** `POST /api/v1/schedule-changes/:id/reject` — ต้องมีสิทธิ์ `schedule.review`

```ts
reject( @Param('id', ParseUUIDPipe) id: string, @Body() dto: ReviewScheduleChangeDto, @CurrentUser() user: AuthUser, )
```
