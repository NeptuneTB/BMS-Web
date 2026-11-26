# `backend/src/modules/users/users.service.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/users/`](README.md) · ไฟล์จริง: [`backend/src/modules/users/users.service.ts`](../../../../../../backend/src/modules/users/users.service.ts) · 229 บรรทัด

## ไฟล์นี้ทำอะไร

กฎของบัญชีผู้ใช้: ใครจัดการบทบาทไหนได้, ห้ามลบ / ระงับ Super Admin คนสุดท้ายหรือตัวเอง, ความยาวรหัสผ่าน, ระงับ / รีเซ็ตแล้ว token เก่าใช้ไม่ได้

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/auth/auth-user.ts`](../../common/auth/auth-user.ts.md) — `AuthUser`
- [`backend/src/common/enums/role.enum.ts`](../../common/enums/role.enum.ts.md) — `Role`
- [`packages/shared/src/index.ts`](../../../../packages/shared/src/index.ts.md) — `manageableRoles`
- [`backend/src/common/utils/password.util.ts`](../../common/utils/password.util.ts.md) — `hashPassword`, `verifyPassword`
- [`backend/src/config/app.config.ts`](../../config/app.config.ts.md) — `appConfig`
- `../../generated/prisma/client.ts` — Prisma Client ที่สร้างอัตโนมัติจาก [`backend/prisma/schema.prisma`](../../../prisma/schema.prisma.md) — `User`
- [`backend/src/modules/audit-logs/audit-logs.service.ts`](../audit-logs/audit-logs.service.ts.md) — `AuditLogsService`
- [`backend/src/modules/users/dto/create-user.dto.ts`](dto/create-user.dto.ts.md) — `CreateUserDto`
- [`backend/src/modules/users/dto/update-user.dto.ts`](dto/update-user.dto.ts.md) — `UpdateProfileDto`, `UpdateUserDto`
- [`backend/src/modules/users/users.repository.ts`](users.repository.ts.md) — `toPublicUser`, `UsersRepository`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/users/profile.controller.ts`](profile.controller.ts.md)
- [`backend/src/modules/users/users.controller.ts`](users.controller.ts.md)
- [`backend/src/modules/users/users.module.ts`](users.module.ts.md)
- [`backend/src/modules/users/users.service.spec.ts`](users.service.spec.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `UsersService`

Service / Provider · export · [บรรทัด 25](../../../../../../backend/src/modules/users/users.service.ts#L25)

```ts
export class UsersService
```

จัดการบัญชีผู้ใช้ทั้งหมด

#### `UsersService.findAll`

method · [บรรทัด 33](../../../../../../backend/src/modules/users/users.service.ts#L33)

```ts
async findAll(roles?: Role[])
```

รายการบัญชี (กรองตามบทบาทได้)

#### `UsersService.findById`

method · [บรรทัด 37](../../../../../../backend/src/modules/users/users.service.ts#L37)

```ts
async findById(id: string)
```

#### `UsersService.create`

method · [บรรทัด 42](../../../../../../backend/src/modules/users/users.service.ts#L42)

```ts
async create(dto: CreateUserDto, actor: AuthUser)
```

เพิ่มบัญชี

#### `UsersService.update`

method · [บรรทัด 69](../../../../../../backend/src/modules/users/users.service.ts#L69)

```ts
async update(id: string, dto: UpdateUserDto, actor: AuthUser)
```

แก้ไขบัญชี

#### `UsersService.setActive`

method · [บรรทัด 108](../../../../../../backend/src/modules/users/users.service.ts#L108)

```ts
async setActive(id: string, active: boolean, actor: AuthUser)
```

ระงับ / เปิดใช้งานบัญชี

#### `UsersService.remove`

method · [บรรทัด 113](../../../../../../backend/src/modules/users/users.service.ts#L113)

```ts
async remove(id: string, actor: AuthUser)
```

ลบบัญชี (ห้ามลบตัวเอง / Super Admin คนสุดท้าย)

#### `UsersService.resetPassword`

method · [บรรทัด 133](../../../../../../backend/src/modules/users/users.service.ts#L133)

```ts
async resetPassword(id: string, newPassword: string, actor: AuthUser)
```

Admin รีเซ็ตรหัสผ่าน (ตัด session เดิมของบัญชีนั้น)

#### `UsersService.changePassword`

method · [บรรทัด 152](../../../../../../backend/src/modules/users/users.service.ts#L152)

```ts
async changePassword( userId: string, oldPassword: string, newPassword: string, )
```

ผู้ใช้เปลี่ยนรหัสผ่านตัวเอง — คืน tokenVersion ใหม่ให้ออก cookie ใหม่

#### `UsersService.updateProfile`

method · [บรรทัด 175](../../../../../../backend/src/modules/users/users.service.ts#L175)

```ts
async updateProfile(userId: string, dto: UpdateProfileDto)
```

แก้ไขโปรไฟล์ตัวเอง

#### `UsersService.updateAvatar`

method · [บรรทัด 180](../../../../../../backend/src/modules/users/users.service.ts#L180)

```ts
async updateAvatar( userId: string, file: { buffer: Buffer; mimetype: string; size: number } | undefined, )
```

รูปโปรไฟล์ — หน้าเว็บย่อรูปแล้ว (~320px) เก็บเป็น data URL

#### `UsersService.assertPasswordPolicy`

method · [บรรทัด 194](../../../../../../backend/src/modules/users/users.service.ts#L194)

```ts
assertPasswordPolicy(pw: string)
```

ตรวจนโยบายรหัสผ่าน

#### `UsersService.assertSuperAdminRemains`

method · [บรรทัด 202](../../../../../../backend/src/modules/users/users.service.ts#L202)

```ts
async assertSuperAdminRemains( u: User, next: { role: Role; active: boolean } | null, )
```

กันไม่ให้ Super Admin ที่ใช้งานอยู่เหลือ 0 คน (next = null คือกำลังลบ)

#### `UsersService.assertCanManage`

method · [บรรทัด 218](../../../../../../backend/src/modules/users/users.service.ts#L218)

```ts
assertCanManage(actor: AuthUser, targetRole: Role)
```

Admin จัดการได้แค่ Technician / Viewer — บัญชี Admin / Super Admin ต้องเป็น Super Admin
