# `backend/src/modules/users/users.repository.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/users/`](README.md) · ไฟล์จริง: [`backend/src/modules/users/users.repository.ts`](../../../../../../backend/src/modules/users/users.repository.ts) · 71 บรรทัด

## ไฟล์นี้ทำอะไร

อ่าน / เขียนบัญชีในฐานข้อมูล และตัดข้อมูลภายใน (แฮชรหัสผ่าน ตัวนับล็อกอินผิด) ก่อนส่งให้หน้าเว็บ

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/database/prisma.service.ts`](../../database/prisma.service.ts.md) — `PrismaService`
- `../../generated/prisma/client.ts` — Prisma Client ที่สร้างอัตโนมัติจาก [`backend/prisma/schema.prisma`](../../../prisma/schema.prisma.md) — `Prisma`, `User`
- [`backend/src/common/enums/role.enum.ts`](../../common/enums/role.enum.ts.md) — `Role`
- [`backend/src/modules/users/entities/user.entity.ts`](entities/user.entity.ts.md) — `PublicUser`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/auth/auth.controller.ts`](../auth/auth.controller.ts.md)
- [`backend/src/modules/auth/auth.service.ts`](../auth/auth.service.ts.md)
- [`backend/src/modules/users/users.module.ts`](users.module.ts.md)
- [`backend/src/modules/users/users.service.ts`](users.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `toPublicUser`

ฟังก์ชัน · export · [บรรทัด 8](../../../../../../backend/src/modules/users/users.repository.ts#L8)

```ts
export function toPublicUser(u: User): PublicUser
```

ตัดข้อมูลภายใน (hash, ตัวนับล็อกอินผิด ฯลฯ) ออกก่อนส่งให้หน้าเว็บ

### `UsersRepository`

Service / Provider · export · [บรรทัด 24](../../../../../../backend/src/modules/users/users.repository.ts#L24)

```ts
export class UsersRepository
```

อ่าน/เขียน บัญชีผู้ใช้ ผ่าน Prisma

#### `UsersRepository.findMany`

method · [บรรทัด 28](../../../../../../backend/src/modules/users/users.repository.ts#L28)

```ts
findMany(roles?: Role[])
```

#### `UsersRepository.findById`

method · [บรรทัด 35](../../../../../../backend/src/modules/users/users.repository.ts#L35)

```ts
findById(id: string)
```

#### `UsersRepository.findByUsername`

method · [บรรทัด 39](../../../../../../backend/src/modules/users/users.repository.ts#L39)

```ts
findByUsername(username: string)
```

#### `UsersRepository.create`

method · [บรรทัด 45](../../../../../../backend/src/modules/users/users.repository.ts#L45)

```ts
create(data: Prisma.UserCreateInput)
```

#### `UsersRepository.update`

method · [บรรทัด 49](../../../../../../backend/src/modules/users/users.repository.ts#L49)

```ts
update(id: string, data: Prisma.UserUpdateInput)
```

#### `UsersRepository.delete`

method · [บรรทัด 53](../../../../../../backend/src/modules/users/users.repository.ts#L53)

```ts
delete(id: string)
```

#### `UsersRepository.countActiveSuperAdmins`

method · [บรรทัด 58](../../../../../../backend/src/modules/users/users.repository.ts#L58)

```ts
countActiveSuperAdmins(excludeId: string)
```

จำนวน Super Admin ที่ใช้งานอยู่ ไม่นับบัญชี excludeId

#### `UsersRepository.hasRequests`

method · [บรรทัด 65](../../../../../../backend/src/modules/users/users.repository.ts#L65)

```ts
hasRequests(id: string)
```

มีรายการ Request ที่บัญชีนี้สร้างไว้ไหม
