# `backend/src/modules/users/users.controller.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/users/`](README.md) · ไฟล์จริง: [`backend/src/modules/users/users.controller.ts`](../../../../../../backend/src/modules/users/users.controller.ts) · 115 บรรทัด

## ไฟล์นี้ทำอะไร

API จัดการบัญชี: รายการ ดู เพิ่ม แก้ ระงับ / เปิดใช้ รีเซ็ตรหัสผ่าน ลบ (ตามสิทธิ์)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/auth/auth-user.ts`](../../common/auth/auth-user.ts.md) — `AuthUser`
- [`backend/src/common/decorators/current-user.decorator.ts`](../../common/decorators/current-user.decorator.ts.md) — `CurrentUser`
- [`backend/src/common/decorators/permissions.decorator.ts`](../../common/decorators/permissions.decorator.ts.md) — `RequirePermissions`
- [`backend/src/common/enums/role.enum.ts`](../../common/enums/role.enum.ts.md) — `Role`
- [`packages/shared/src/index.ts`](../../../../packages/shared/src/index.ts.md) — `manageableRoles`
- [`backend/src/modules/users/dto/change-password.dto.ts`](dto/change-password.dto.ts.md) — `ResetPasswordDto`
- [`backend/src/modules/users/dto/create-user.dto.ts`](dto/create-user.dto.ts.md) — `CreateUserDto`
- [`backend/src/modules/users/dto/update-user.dto.ts`](dto/update-user.dto.ts.md) — `UpdateUserDto`
- [`backend/src/modules/users/users.service.ts`](users.service.ts.md) — `UsersService`

**ใช้ไลบรารีภายนอก:** `@nestjs/swagger`, `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/users/users.module.ts`](users.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `UsersController`

Controller (รับคำขอ API) · export · [บรรทัด 26](../../../../../../backend/src/modules/users/users.controller.ts#L26)

```ts
export class UsersController
```

จัดการบัญชี (Admin: Technician / Viewer, Super Admin: ทุกบทบาท)

#### `UsersController.findAll`

method · [บรรทัด 33](../../../../../../backend/src/modules/users/users.controller.ts#L33)

**API:** `GET /api/v1/users`

```ts
findAll(@CurrentUser() user: AuthUser, @Query('roles') roles?: string)
```

รายการบัญชี (?roles=TECHNICIAN,VIEWER) — เห็นเฉพาะบทบาทที่ตัวเองจัดการได้

#### `UsersController.findOne`

method · [บรรทัด 47](../../../../../../backend/src/modules/users/users.controller.ts#L47)

**API:** `GET /api/v1/users/:id`

```ts
async findOne( @Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: AuthUser, )
```

ดูบัญชี

#### `UsersController.create`

method · [บรรทัด 59](../../../../../../backend/src/modules/users/users.controller.ts#L59)

**API:** `POST /api/v1/users`

```ts
create(@Body() dto: CreateUserDto, @CurrentUser() user: AuthUser)
```

เพิ่มบัญชี — คืน { id }

#### `UsersController.update`

method · [บรรทัด 65](../../../../../../backend/src/modules/users/users.controller.ts#L65)

**API:** `PATCH /api/v1/users/:id`

```ts
update( @Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateUserDto, @CurrentUser() user: AuthUser, )
```

แก้ไขบัญชี

#### `UsersController.suspend`

method · [บรรทัด 75](../../../../../../backend/src/modules/users/users.controller.ts#L75)

**API:** `POST /api/v1/users/:id/suspend`

```ts
async suspend( @Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: AuthUser, )
```

ระงับบัญชี

#### `UsersController.activate`

method · [บรรทัด 85](../../../../../../backend/src/modules/users/users.controller.ts#L85)

**API:** `POST /api/v1/users/:id/activate`

```ts
async activate( @Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: AuthUser, )
```

เปิดใช้งานบัญชี

#### `UsersController.resetPassword`

method · [บรรทัด 95](../../../../../../backend/src/modules/users/users.controller.ts#L95)

**API:** `POST /api/v1/users/:id/reset-password`

```ts
resetPassword( @Param('id', ParseUUIDPipe) id: string, @Body() dto: ResetPasswordDto, @CurrentUser() user: AuthUser, )
```

รีเซ็ตรหัสผ่าน

#### `UsersController.remove`

method · [บรรทัด 106](../../../../../../backend/src/modules/users/users.controller.ts#L106)

**API:** `DELETE /api/v1/users/:id`

```ts
remove( @Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: AuthUser, )
```

ลบบัญชี
