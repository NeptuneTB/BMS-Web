# `backend/src/common/decorators/roles.decorator.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/decorators/`](README.md) · ไฟล์จริง: [`backend/src/common/decorators/roles.decorator.ts`](../../../../../../backend/src/common/decorators/roles.decorator.ts)

## ไฟล์นี้ทำอะไร

ป้าย @Roles(...) ติดเหนือ endpoint เพื่อบอกว่าบทบาทไหนเข้าได้ — roles.guard จะอ่านป้ายนี้

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/common/enums/role.enum.ts`](../enums/role.enum.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { SetMetadata } from '@nestjs/common';
```

ดึง SetMetadata — ตัวแปะข้อมูลไว้กับ endpoint

**บรรทัด 2**

```ts
import type { Role } from '../enums/role.enum.ts';
```

ดึงรายการบทบาท

**บรรทัด 4**

```ts
export const ROLES_KEY = 'roles';
```

ชื่อช่องที่ใช้เก็บข้อมูลบทบาท

**บรรทัด 5**

```ts
/** กำหนดบทบาทที่เข้า endpoint ได้ เช่น @Roles(Role.Admin) */
```

คอมเมนต์ พร้อมตัวอย่างการใช้

**บรรทัด 6**

```ts
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);
```

สร้างป้าย Roles: รับบทบาทได้หลายตัว แล้วแปะไว้กับ endpoint
