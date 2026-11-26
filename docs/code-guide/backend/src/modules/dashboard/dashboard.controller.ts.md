# `backend/src/modules/dashboard/dashboard.controller.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/dashboard/`](README.md) · ไฟล์จริง: [`backend/src/modules/dashboard/dashboard.controller.ts`](../../../../../../backend/src/modules/dashboard/dashboard.controller.ts) · 18 บรรทัด

## ไฟล์นี้ทำอะไร

API GET /dashboard: ตัวเลขสรุปของหน้า Dashboard

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/decorators/permissions.decorator.ts`](../../common/decorators/permissions.decorator.ts.md) — `RequirePermissions`
- [`backend/src/modules/dashboard/dashboard.service.ts`](dashboard.service.ts.md) — `DashboardService`

**ใช้ไลบรารีภายนอก:** `@nestjs/swagger`, `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/dashboard/dashboard.module.ts`](dashboard.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `DashboardController`

Controller (รับคำขอ API) · export · [บรรทัด 7](../../../../../../backend/src/modules/dashboard/dashboard.controller.ts#L7)

```ts
export class DashboardController
```

ภาพรวมระบบ

#### `DashboardController.summary`

method · [บรรทัด 13](../../../../../../backend/src/modules/dashboard/dashboard.controller.ts#L13)

**API:** `GET /api/v1/dashboard`

```ts
summary()
```
