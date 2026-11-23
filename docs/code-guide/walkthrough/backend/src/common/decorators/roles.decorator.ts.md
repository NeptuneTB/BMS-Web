# `backend/src/common/decorators/roles.decorator.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/common/decorators/roles.decorator.ts`](../../../../../../../backend/src/common/decorators/roles.decorator.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ป้าย @Roles(...) ติดเหนือ endpoint เพื่อบอกว่าบทบาทไหนเข้าได้ — roles.guard จะอ่านป้ายนี้

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (10 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 11**

```ts
import { SetMetadata } from '@nestjs/common';
```

ดึง SetMetadata — ตัวแปะข้อมูลไว้กับ endpoint

**บรรทัด 12**

```ts
import type { Role } from '../enums/role.enum.ts';
```

ดึงรายการบทบาท

**บรรทัด 14**

```ts
export const ROLES_KEY = 'roles';
```

ชื่อช่องที่ใช้เก็บข้อมูลบทบาท

**บรรทัด 15**

```ts
/** กำหนดบทบาทที่เข้า endpoint ได้ เช่น @Roles(Role.Admin) */
```

คอมเมนต์ พร้อมตัวอย่างการใช้

**บรรทัด 16**

```ts
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);
```

สร้างป้าย Roles: รับบทบาทได้หลายตัว แล้วแปะไว้กับ endpoint
