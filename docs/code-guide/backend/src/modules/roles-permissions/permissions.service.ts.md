# `backend/src/modules/roles-permissions/permissions.service.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/roles-permissions/`](README.md) · ไฟล์จริง: [`backend/src/modules/roles-permissions/permissions.service.ts`](../../../../../../backend/src/modules/roles-permissions/permissions.service.ts) · 50 บรรทัด

## ไฟล์นี้ทำอะไร

อ่านสิทธิ์ของแต่ละบทบาทจากตาราง role_permissions (เก็บ cache 30 วินาที) — AuthGuard ใช้แนบสิทธิ์ให้ผู้ใช้

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/enums/role.enum.ts`](../../common/enums/role.enum.ts.md) — `Role`
- [`packages/shared/src/index.ts`](../../../../packages/shared/src/index.ts.md) — `ALL_PERMISSIONS`, `ALL_ROLES`, `defaultPermissions`, `isPermission`, `Permission`
- [`backend/src/database/prisma.service.ts`](../../database/prisma.service.ts.md) — `PrismaService`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/common/guards/auth.guard.ts`](../../common/guards/auth.guard.ts.md)
- [`backend/src/modules/auth/auth.controller.ts`](../auth/auth.controller.ts.md)
- [`backend/src/modules/roles-permissions/roles-permissions.module.ts`](roles-permissions.module.ts.md)
- [`backend/src/modules/roles-permissions/roles-permissions.service.ts`](roles-permissions.service.ts.md)
- [`backend/src/modules/work-orders/work-orders.service.ts`](../work-orders/work-orders.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `PermissionsService`

Service / Provider · export · [บรรทัด 15](../../../../../../backend/src/modules/roles-permissions/permissions.service.ts#L15)

```ts
export class PermissionsService
```

สิทธิ์ของแต่ละบทบาทจากตาราง role_permissions (มี cache)

#### `PermissionsService.forRole`

method · [บรรทัด 22](../../../../../../backend/src/modules/roles-permissions/permissions.service.ts#L22)

```ts
async forRole(role: Role): Promise<Permission[]>
```

สิทธิ์ทั้งหมดของบทบาท

#### `PermissionsService.matrix`

method · [บรรทัด 27](../../../../../../backend/src/modules/roles-permissions/permissions.service.ts#L27)

```ts
async matrix(): Promise<Map<Role, Permission[]>>
```

บทบาท -> สิทธิ์ (ทุกบทบาท)

#### `PermissionsService.invalidate`

method · [บรรทัด 46](../../../../../../backend/src/modules/roles-permissions/permissions.service.ts#L46)

```ts
invalidate()
```

ล้าง cache หลังแก้สิทธิ์
