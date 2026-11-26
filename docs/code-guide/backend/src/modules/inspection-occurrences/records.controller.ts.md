# `backend/src/modules/inspection-occurrences/records.controller.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-occurrences/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/records.controller.ts`](../../../../../../backend/src/modules/inspection-occurrences/records.controller.ts) · 192 บรรทัด

## ไฟล์นี้ทำอะไร

API ของ Request: รายการ, รายละเอียด, เพิ่ม, แก้แต่ละส่วน, เปลี่ยนสถานะ, ส่งงาน / ยืนยัน / ส่งกลับ, Duplicate, ลบ, งานที่กำลังจะมาถึง

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/auth/auth-user.ts`](../../common/auth/auth-user.ts.md) — `AuthUser`
- [`backend/src/common/decorators/current-user.decorator.ts`](../../common/decorators/current-user.decorator.ts.md) — `CurrentUser`
- [`backend/src/common/decorators/permissions.decorator.ts`](../../common/decorators/permissions.decorator.ts.md) — `RequirePermissions`
- [`backend/src/modules/inspection-occurrences/dto/create-record.dto.ts`](dto/create-record.dto.ts.md) — `CreateRecordDto`
- [`backend/src/modules/inspection-occurrences/dto/record-filter.dto.ts`](dto/record-filter.dto.ts.md) — `RecordFilterDto`
- [`backend/src/modules/inspection-occurrences/dto/update-record.dto.ts`](dto/update-record.dto.ts.md) — `DuplicateRecordDto`, `RejectRecordDto`, `SignatureBlockDto`, `UpdateRequestSectionDto`
- [`backend/src/modules/inspection-occurrences/records.service.ts`](records.service.ts.md) — `RecordsService`

**ใช้ไลบรารีภายนอก:** `@nestjs/swagger`, `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/inspection-occurrences/inspection-occurrences.module.ts`](inspection-occurrences.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `RecordsController`

Controller (รับคำขอ API) · export · [บรรทัด 29](../../../../../../backend/src/modules/inspection-occurrences/records.controller.ts#L29)

```ts
export class RecordsController
```

All Requests ของแต่ละอุปกรณ์ + แผงรายละเอียด (ดูได้ทุกบทบาท)

#### `RecordsController.findAll`

method · [บรรทัด 37](../../../../../../backend/src/modules/inspection-occurrences/records.controller.ts#L37)

**API:** `GET /api/v1/records`

```ts
findAll(@Query() filter: RecordFilterDto)
```

รายการ (?deviceId=&cat=)

#### `RecordsController.upcoming`

method · [บรรทัด 43](../../../../../../backend/src/modules/inspection-occurrences/records.controller.ts#L43)

**API:** `GET /api/v1/records/upcoming`

```ts
async upcoming(@CurrentUser() user: AuthUser)
```

งานที่กำลังจะมาถึง (Home)

#### `RecordsController.pickNearest`

method · [บรรทัด 49](../../../../../../backend/src/modules/inspection-occurrences/records.controller.ts#L49)

**API:** `GET /api/v1/records/nearest/:deviceId`

```ts
pickNearest(@Param('deviceId') deviceId: string)
```

รายการที่ใกล้วันนี้ที่สุดของอุปกรณ์

#### `RecordsController.findOne`

method · [บรรทัด 55](../../../../../../backend/src/modules/inspection-occurrences/records.controller.ts#L55)

**API:** `GET /api/v1/records/:id`

```ts
findOne(@Param('id', ParseUUIDPipe) id: string)
```

รายละเอียดรายการ

#### `RecordsController.create`

method · [บรรทัด 61](../../../../../../backend/src/modules/inspection-occurrences/records.controller.ts#L61)

**API:** `POST /api/v1/records` — ต้องมีสิทธิ์ `records.edit`

```ts
create(@Body() dto: CreateRecordDto, @CurrentUser() user: AuthUser)
```

เพิ่มรายการ — คืน { id }

#### `RecordsController.updateRequest`

method · [บรรทัด 68](../../../../../../backend/src/modules/inspection-occurrences/records.controller.ts#L68)

**API:** `PATCH /api/v1/records/:id/request` — ต้องมีสิทธิ์ `records.edit`

```ts
updateRequest( @Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateRequestSectionDto, @CurrentUser() user: AuthUser, )
```

Edit ส่วน Request

#### `RecordsController.updateInspection`

method · [บรรทัด 80](../../../../../../backend/src/modules/inspection-occurrences/records.controller.ts#L80)

**API:** `PATCH /api/v1/records/:id/inspection` — ต้องมีสิทธิ์ `records.edit`

```ts
updateInspection( @Param('id', ParseUUIDPipe) id: string, @Body() data: unknown, @CurrentUser() user: AuthUser, )
```

Edit ส่วน Inspection Details

#### `RecordsController.updateServicePerson`

method · [บรรทัด 92](../../../../../../backend/src/modules/inspection-occurrences/records.controller.ts#L92)

**API:** `PATCH /api/v1/records/:id/service` — ต้องมีสิทธิ์ `records.edit`

```ts
updateServicePerson( @Param('id', ParseUUIDPipe) id: string, @Body() dto: SignatureBlockDto, @CurrentUser() user: AuthUser, )
```

Edit ส่วน Service Person

#### `RecordsController.updateCustomer`

method · [บรรทัด 104](../../../../../../backend/src/modules/inspection-occurrences/records.controller.ts#L104)

**API:** `PATCH /api/v1/records/:id/customer` — ต้องมีสิทธิ์ `records.edit`

```ts
updateCustomer( @Param('id', ParseUUIDPipe) id: string, @Body() dto: SignatureBlockDto, @CurrentUser() user: AuthUser, )
```

Edit ส่วน Customer

#### `RecordsController.duplicate`

method · [บรรทัด 116](../../../../../../backend/src/modules/inspection-occurrences/records.controller.ts#L116)

**API:** `POST /api/v1/records/:id/duplicate` — ต้องมีสิทธิ์ `records.edit`

```ts
duplicate( @Param('id', ParseUUIDPipe) id: string, @Body() dto: DuplicateRecordDto, @CurrentUser() user: AuthUser, )
```

Duplicate เป็นวันใหม่ — คืน { id }

#### `RecordsController.markCompleted`

method · [บรรทัด 127](../../../../../../backend/src/modules/inspection-occurrences/records.controller.ts#L127)

**API:** `POST /api/v1/records/:id/complete` — ต้องมีสิทธิ์ `records.approve`

```ts
markCompleted( @Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: AuthUser, )
```

Mark as Completed (Admin)

#### `RecordsController.submit`

method · [บรรทัด 138](../../../../../../backend/src/modules/inspection-occurrences/records.controller.ts#L138)

**API:** `POST /api/v1/records/:id/submit` — ต้องมีสิทธิ์ `records.submit`

```ts
submit( @Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: AuthUser, )
```

ช่างส่งงาน -> รอการยืนยัน

#### `RecordsController.confirm`

method · [บรรทัด 149](../../../../../../backend/src/modules/inspection-occurrences/records.controller.ts#L149)

**API:** `POST /api/v1/records/:id/confirm` — ต้องมีสิทธิ์ `records.approve`

```ts
confirm( @Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: AuthUser, )
```

Admin ยืนยันงาน -> เสร็จสิ้น

#### `RecordsController.reject`

method · [บรรทัด 160](../../../../../../backend/src/modules/inspection-occurrences/records.controller.ts#L160)

**API:** `POST /api/v1/records/:id/reject` — ต้องมีสิทธิ์ `records.approve`

```ts
reject( @Param('id', ParseUUIDPipe) id: string, @Body() dto: RejectRecordDto, @CurrentUser() user: AuthUser, )
```

Admin ส่งงานกลับให้ช่างแก้ -> กำลังดำเนินการ

#### `RecordsController.exportRecord`

method · [บรรทัด 172](../../../../../../backend/src/modules/inspection-occurrences/records.controller.ts#L172)

**API:** `GET /api/v1/records/:id/export`

```ts
async exportRecord(@Param('id', ParseUUIDPipe) id: string)
```

Export (ไฟล์ JSON)

#### `RecordsController.remove`

method · [บรรทัด 182](../../../../../../backend/src/modules/inspection-occurrences/records.controller.ts#L182)

**API:** `DELETE /api/v1/records/:id` — ต้องมีสิทธิ์ `records.delete`

```ts
remove( @Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: AuthUser, )
```

Delete (Admin)
