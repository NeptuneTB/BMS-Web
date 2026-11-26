# `backend/src/modules/inspection-occurrences/my-requests.controller.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-occurrences/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/my-requests.controller.ts`](../../../../../../backend/src/modules/inspection-occurrences/my-requests.controller.ts) · 28 บรรทัด

## ไฟล์นี้ทำอะไร

API My Request: รายการที่ตัวเองแจ้ง (Admin / Super Admin)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/auth/auth-user.ts`](../../common/auth/auth-user.ts.md) — `AuthUser`
- [`backend/src/common/decorators/current-user.decorator.ts`](../../common/decorators/current-user.decorator.ts.md) — `CurrentUser`
- [`backend/src/common/decorators/permissions.decorator.ts`](../../common/decorators/permissions.decorator.ts.md) — `RequirePermissions`
- [`backend/src/modules/inspection-occurrences/dto/create-record.dto.ts`](dto/create-record.dto.ts.md) — `CreateRecordDto`
- [`backend/src/modules/inspection-occurrences/records.service.ts`](records.service.ts.md) — `RecordsService`

**ใช้ไลบรารีภายนอก:** `@nestjs/swagger`, `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/inspection-occurrences/inspection-occurrences.module.ts`](inspection-occurrences.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `MyRequestsController`

Controller (รับคำขอ API) · export · [บรรทัด 10](../../../../../../backend/src/modules/inspection-occurrences/my-requests.controller.ts#L10)

```ts
export class MyRequestsController
```

หน้า My Request (เฉพาะ Admin / Super Admin)

#### `MyRequestsController.findMine`

method · [บรรทัด 17](../../../../../../backend/src/modules/inspection-occurrences/my-requests.controller.ts#L17)

**API:** `GET /api/v1/my-requests`

```ts
findMine(@CurrentUser() user: AuthUser)
```

Request ที่ตัวเองแจ้ง

#### `MyRequestsController.create`

method · [บรรทัด 23](../../../../../../backend/src/modules/inspection-occurrences/my-requests.controller.ts#L23)

**API:** `POST /api/v1/my-requests`

```ts
create(@Body() dto: CreateRecordDto, @CurrentUser() user: AuthUser)
```

แจ้ง Request ใหม่ — คืน { id }
