# `backend/src/modules/reports/reports.controller.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/reports/`](README.md) · ไฟล์จริง: [`backend/src/modules/reports/reports.controller.ts`](../../../../../../backend/src/modules/reports/reports.controller.ts) · 61 บรรทัด

## ไฟล์นี้ทำอะไร

API ออกรายงาน: สรุปงานประจำเดือน และประวัติบำรุงรักษาของอุปกรณ์ (?format=pdf|xlsx)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/auth/auth-user.ts`](../../common/auth/auth-user.ts.md) — `AuthUser`
- [`backend/src/common/decorators/current-user.decorator.ts`](../../common/decorators/current-user.decorator.ts.md) — `CurrentUser`
- [`backend/src/common/decorators/permissions.decorator.ts`](../../common/decorators/permissions.decorator.ts.md) — `RequirePermissions`
- [`backend/src/modules/reports/report.types.ts`](report.types.ts.md) — `ReportFormat`
- [`backend/src/modules/reports/reports.service.ts`](reports.service.ts.md) — `ReportsService`

**ใช้ไลบรารีภายนอก:** `@nestjs/swagger`, `@nestjs/common`, `class-transformer`, `class-validator`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/reports/reports.module.ts`](reports.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `FormatQuery`

Class · [บรรทัด 11](../../../../../../backend/src/modules/reports/reports.controller.ts#L11)

```ts
class FormatQuery
```

### `MonthlyQuery`

Class · [บรรทัด 15](../../../../../../backend/src/modules/reports/reports.controller.ts#L15)

```ts
class MonthlyQuery extends FormatQuery
```

### `RangeQuery`

Class · [บรรทัด 19](../../../../../../backend/src/modules/reports/reports.controller.ts#L19)

```ts
class RangeQuery extends FormatQuery
```

### `ReportsController`

Controller (รับคำขอ API) · export · [บรรทัด 25](../../../../../../backend/src/modules/reports/reports.controller.ts#L25)

```ts
export class ReportsController
```

ออกรายงาน PDF / Excel

#### `ReportsController.monthly`

method · [บรรทัด 36](../../../../../../backend/src/modules/reports/reports.controller.ts#L36)

**API:** `GET /api/v1/reports/monthly`

```ts
async monthly(@Query() q: MonthlyQuery, @CurrentUser() user: AuthUser)
```

สรุปงานประจำเดือน ?year=&month=&format=pdf|xlsx

#### `ReportsController.equipment`

method · [บรรทัด 43](../../../../../../backend/src/modules/reports/reports.controller.ts#L43)

**API:** `GET /api/v1/reports/equipment/:deviceId`

```ts
async equipment( @Param('deviceId') deviceId: string, @Query() q: RangeQuery, @CurrentUser() user: AuthUser, )
```

ประวัติบำรุงรักษาของอุปกรณ์ ?from=&to=&format=
