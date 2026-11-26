# `backend/src/modules/roles-permissions/roles-permissions.service.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/roles-permissions/`](README.md) · ไฟล์จริง: [`backend/src/modules/roles-permissions/roles-permissions.service.ts`](../../../../../../backend/src/modules/roles-permissions/roles-permissions.service.ts) · 78 บรรทัด

## ไฟล์นี้ทำอะไร

กฎของหน้าสิทธิ์ตามบทบาท: สิทธิ์ที่ล็อกไว้เปลี่ยนไม่ได้ (กัน Super Admin ล็อกตัวเองออก) แล้วล้าง cache

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/auth/auth-user.ts`](../../common/auth/auth-user.ts.md) — `AuthUser`
- [`backend/src/common/enums/role.enum.ts`](../../common/enums/role.enum.ts.md) — `Role`
- [`packages/shared/src/index.ts`](../../../../packages/shared/src/index.ts.md) — `ALL_PERMISSIONS`, `ALL_ROLES`, `isLocked`, `isPermission`, `PERMISSIONS`, `Permission`
- [`backend/src/database/prisma.service.ts`](../../database/prisma.service.ts.md) — `PrismaService`
- [`backend/src/modules/audit-logs/audit-logs.service.ts`](../audit-logs/audit-logs.service.ts.md) — `AuditLogsService`
- [`backend/src/modules/roles-permissions/permissions.service.ts`](permissions.service.ts.md) — `PermissionsService`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/roles-permissions/roles-permissions.controller.ts`](roles-permissions.controller.ts.md)
- [`backend/src/modules/roles-permissions/roles-permissions.module.ts`](roles-permissions.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `RolesPermissionsService`

Service / Provider · export · [บรรทัด 17](../../../../../../backend/src/modules/roles-permissions/roles-permissions.service.ts#L17)

```ts
export class RolesPermissionsService
```

หน้า Settings > สิทธิ์ตามบทบาท

#### `RolesPermissionsService.get`

method · [บรรทัด 26](../../../../../../backend/src/modules/roles-permissions/roles-permissions.service.ts#L26)

```ts
async get()
```

รายการสิทธิ์ทั้งหมด + สิทธิ์ปัจจุบันของแต่ละบทบาท

#### `RolesPermissionsService.setRole`

method · [บรรทัด 44](../../../../../../backend/src/modules/roles-permissions/roles-permissions.service.ts#L44)

```ts
async setRole(role: Role, requested: string[], actor: AuthUser)
```

ตั้งสิทธิ์ของบทบาท (แทนที่ทั้งชุด) — สิทธิ์ที่ล็อกไว้คงค่าเดิมเสมอ
