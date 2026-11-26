# `backend/src/common/auth/auth-user.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/auth/`](README.md) · ไฟล์จริง: [`backend/src/common/auth/auth-user.ts`](../../../../../../backend/src/common/auth/auth-user.ts) · 16 บรรทัด

## ไฟล์นี้ทำอะไร

ชนิดข้อมูลผู้ใช้ที่ส่งคำขอ (รหัส บทบาท สิทธิ์) ที่ AuthGuard แนบไว้ และฟังก์ชัน can() ตรวจว่ามีสิทธิ์หรือไม่

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/enums/role.enum.ts`](../enums/role.enum.ts.md) — `Role`
- [`packages/shared/src/index.ts`](../../../../packages/shared/src/index.ts.md) — `Permission`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/common/decorators/current-user.decorator.ts`](../decorators/current-user.decorator.ts.md)
- [`backend/src/common/guards/auth.guard.ts`](../guards/auth.guard.ts.md)
- [`backend/src/common/guards/permissions.guard.ts`](../guards/permissions.guard.ts.md)
- [`backend/src/modules/attachments/attachments.controller.ts`](../../modules/attachments/attachments.controller.ts.md)
- [`backend/src/modules/attachments/attachments.service.ts`](../../modules/attachments/attachments.service.ts.md)
- [`backend/src/modules/auth/auth.controller.ts`](../../modules/auth/auth.controller.ts.md)
- [`backend/src/modules/equipment/equipment.controller.ts`](../../modules/equipment/equipment.controller.ts.md)
- [`backend/src/modules/equipment/equipment.service.ts`](../../modules/equipment/equipment.service.ts.md)
- [`backend/src/modules/inspection-occurrences/my-requests.controller.ts`](../../modules/inspection-occurrences/my-requests.controller.ts.md)
- [`backend/src/modules/inspection-occurrences/records.controller.ts`](../../modules/inspection-occurrences/records.controller.ts.md)
- [`backend/src/modules/inspection-occurrences/records.service.ts`](../../modules/inspection-occurrences/records.service.ts.md)
- [`backend/src/modules/inspection-occurrences/schedule-changes.controller.ts`](../../modules/inspection-occurrences/schedule-changes.controller.ts.md)
- [`backend/src/modules/inspection-occurrences/schedule-changes.service.ts`](../../modules/inspection-occurrences/schedule-changes.service.ts.md)
- [`backend/src/modules/inspection-occurrences/tests/records.service.spec.ts`](../../modules/inspection-occurrences/tests/records.service.spec.ts.md)
- [`backend/src/modules/notifications/notification-rules.service.ts`](../../modules/notifications/notification-rules.service.ts.md)
- [`backend/src/modules/notifications/notifications.controller.ts`](../../modules/notifications/notifications.controller.ts.md)
- [`backend/src/modules/notifications/notifications.service.ts`](../../modules/notifications/notifications.service.ts.md)
- [`backend/src/modules/reports/reports.controller.ts`](../../modules/reports/reports.controller.ts.md)
- [`backend/src/modules/reports/reports.service.ts`](../../modules/reports/reports.service.ts.md)
- [`backend/src/modules/roles-permissions/roles-permissions.controller.ts`](../../modules/roles-permissions/roles-permissions.controller.ts.md)
- [`backend/src/modules/roles-permissions/roles-permissions.service.ts`](../../modules/roles-permissions/roles-permissions.service.ts.md)
- [`backend/src/modules/users/profile.controller.ts`](../../modules/users/profile.controller.ts.md)
- [`backend/src/modules/users/users.controller.ts`](../../modules/users/users.controller.ts.md)
- [`backend/src/modules/users/users.service.spec.ts`](../../modules/users/users.service.spec.ts.md)
- [`backend/src/modules/users/users.service.ts`](../../modules/users/users.service.ts.md)
- [`backend/src/modules/work-orders/work-orders.controller.ts`](../../modules/work-orders/work-orders.controller.ts.md)
- [`backend/src/modules/work-orders/work-orders.service.ts`](../../modules/work-orders/work-orders.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `AuthUser`

ชนิดข้อมูล (type) · export · [บรรทัด 5](../../../../../../backend/src/common/auth/auth-user.ts#L5)

```ts
export interface AuthUser {
```

ผู้ใช้ที่ส่งคำขอ (AuthGuard ใส่ไว้ที่ request.user)

### `can`

ฟังก์ชัน · export · [บรรทัด 14](../../../../../../backend/src/common/auth/auth-user.ts#L14)

```ts
export const can = (u: AuthUser | null | undefined, p: Permission) =>
```

ผู้ใช้มีสิทธิ์นี้
