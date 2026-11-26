# `backend/src/common/decorators/current-user.decorator.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/decorators/`](README.md) · ไฟล์จริง: [`backend/src/common/decorators/current-user.decorator.ts`](../../../../../../backend/src/common/decorators/current-user.decorator.ts) · 10 บรรทัด

## ไฟล์นี้ทำอะไร

@CurrentUser() — ดึงผู้ใช้ที่ล็อกอินอยู่มาเป็นพารามิเตอร์ของฟังก์ชันใน controller

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/auth/auth-user.ts`](../auth/auth-user.ts.md) — `AuthUser`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/attachments/attachments.controller.ts`](../../modules/attachments/attachments.controller.ts.md)
- [`backend/src/modules/auth/auth.controller.ts`](../../modules/auth/auth.controller.ts.md)
- [`backend/src/modules/equipment/equipment.controller.ts`](../../modules/equipment/equipment.controller.ts.md)
- [`backend/src/modules/inspection-occurrences/my-requests.controller.ts`](../../modules/inspection-occurrences/my-requests.controller.ts.md)
- [`backend/src/modules/inspection-occurrences/records.controller.ts`](../../modules/inspection-occurrences/records.controller.ts.md)
- [`backend/src/modules/inspection-occurrences/schedule-changes.controller.ts`](../../modules/inspection-occurrences/schedule-changes.controller.ts.md)
- [`backend/src/modules/notifications/notifications.controller.ts`](../../modules/notifications/notifications.controller.ts.md)
- [`backend/src/modules/reports/reports.controller.ts`](../../modules/reports/reports.controller.ts.md)
- [`backend/src/modules/roles-permissions/roles-permissions.controller.ts`](../../modules/roles-permissions/roles-permissions.controller.ts.md)
- [`backend/src/modules/users/profile.controller.ts`](../../modules/users/profile.controller.ts.md)
- [`backend/src/modules/users/users.controller.ts`](../../modules/users/users.controller.ts.md)
- [`backend/src/modules/work-orders/work-orders.controller.ts`](../../modules/work-orders/work-orders.controller.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `CurrentUser`

ฟังก์ชัน · export · [บรรทัด 5](../../../../../../backend/src/common/decorators/current-user.decorator.ts#L5)

```ts
export const CurrentUser = createParamDecorator(
```

ดึงบัญชีที่ล็อกอินอยู่จาก request (AuthGuard ใส่ไว้)
