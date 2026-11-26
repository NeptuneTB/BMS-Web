# `backend/src/modules/roles-permissions/roles-permissions.controller.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/roles-permissions/`](README.md) · ไฟล์จริง: [`backend/src/modules/roles-permissions/roles-permissions.controller.ts`](../../../../../../backend/src/modules/roles-permissions/roles-permissions.controller.ts) · 38 บรรทัด

## ไฟล์นี้ทำอะไร

API สิทธิ์ตามบทบาท (Super Admin): ดูสิทธิ์ทั้งหมด และตั้งสิทธิ์ของบทบาท

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/auth/auth-user.ts`](../../common/auth/auth-user.ts.md) — `AuthUser`
- [`backend/src/common/decorators/current-user.decorator.ts`](../../common/decorators/current-user.decorator.ts.md) — `CurrentUser`
- [`backend/src/common/decorators/permissions.decorator.ts`](../../common/decorators/permissions.decorator.ts.md) — `RequirePermissions`
- [`backend/src/common/enums/role.enum.ts`](../../common/enums/role.enum.ts.md) — `Role`
- [`backend/src/modules/roles-permissions/roles-permissions.service.ts`](roles-permissions.service.ts.md) — `RolesPermissionsService`

**ใช้ไลบรารีภายนอก:** `@nestjs/swagger`, `@nestjs/common`, `class-validator`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/roles-permissions/roles-permissions.module.ts`](roles-permissions.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `SetRolePermissionsDto`

Class · [บรรทัด 10](../../../../../../backend/src/modules/roles-permissions/roles-permissions.controller.ts#L10)

```ts
class SetRolePermissionsDto
```

### `RolesPermissionsController`

Controller (รับคำขอ API) · export · [บรรทัด 18](../../../../../../backend/src/modules/roles-permissions/roles-permissions.controller.ts#L18)

```ts
export class RolesPermissionsController
```

สิทธิ์ตามบทบาท (Super Admin)

#### `RolesPermissionsController.get`

method · [บรรทัด 24](../../../../../../backend/src/modules/roles-permissions/roles-permissions.controller.ts#L24)

**API:** `GET /api/v1/roles-permissions`

```ts
get()
```

#### `RolesPermissionsController.set`

method · [บรรทัด 29](../../../../../../backend/src/modules/roles-permissions/roles-permissions.controller.ts#L29)

**API:** `PUT /api/v1/roles-permissions/:role`

```ts
set( @Param('role', new ParseEnumPipe(Role)) role: Role, @Body() dto: SetRolePermissionsDto, @CurrentUser() user: AuthUser, )
```
