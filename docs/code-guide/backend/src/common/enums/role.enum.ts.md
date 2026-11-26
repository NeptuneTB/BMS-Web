# `backend/src/common/enums/role.enum.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/enums/`](README.md) · ไฟล์จริง: [`backend/src/common/enums/role.enum.ts`](../../../../../../backend/src/common/enums/role.enum.ts) · 12 บรรทัด

## ไฟล์นี้ทำอะไร

บทบาทผู้ใช้ 4 แบบ: SUPER_ADMIN / ADMIN / TECHNICIAN / VIEWER

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/common/auth/auth-user.ts`](../auth/auth-user.ts.md)
- [`backend/src/modules/notifications/dto/notification-rule.dto.ts`](../../modules/notifications/dto/notification-rule.dto.ts.md)
- [`backend/src/modules/notifications/notification-generator.service.ts`](../../modules/notifications/notification-generator.service.ts.md)
- [`backend/src/modules/roles-permissions/permissions.service.ts`](../../modules/roles-permissions/permissions.service.ts.md)
- [`backend/src/modules/roles-permissions/roles-permissions.controller.ts`](../../modules/roles-permissions/roles-permissions.controller.ts.md)
- [`backend/src/modules/roles-permissions/roles-permissions.service.ts`](../../modules/roles-permissions/roles-permissions.service.ts.md)
- [`backend/src/modules/users/dto/create-user.dto.ts`](../../modules/users/dto/create-user.dto.ts.md)
- [`backend/src/modules/users/dto/update-user.dto.ts`](../../modules/users/dto/update-user.dto.ts.md)
- [`backend/src/modules/users/entities/user.entity.ts`](../../modules/users/entities/user.entity.ts.md)
- [`backend/src/modules/users/users.controller.ts`](../../modules/users/users.controller.ts.md)
- [`backend/src/modules/users/users.repository.ts`](../../modules/users/users.repository.ts.md)
- [`backend/src/modules/users/users.service.ts`](../../modules/users/users.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `Role`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 5](../../../../../../backend/src/common/enums/role.enum.ts#L5)

```ts
export const Role = {
```

บทบาทผู้ใช้ (ADR-0002)
mockup เดิม: admin L1 → SuperAdmin, admin L2 → Admin, tech → Technician, user → Viewer

### `Role`

ชนิดข้อมูล (type) · export · [บรรทัด 11](../../../../../../backend/src/common/enums/role.enum.ts#L11)

```ts
export type Role = (typeof Role)[keyof typeof Role];
```
