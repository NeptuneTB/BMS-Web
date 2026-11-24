# `backend/src/modules/users/dto/update-user.dto.ts`

> [หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/users/dto/`](README.md) · ไฟล์จริง: [`backend/src/modules/users/dto/update-user.dto.ts`](../../../../../../../backend/src/modules/users/dto/update-user.dto.ts)

## ไฟล์นี้ทำอะไร

แบบฟอร์มข้อมูล (DTO) ของ "บัญชีผู้ใช้" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/common/enums/role.enum.ts`](../../../common/enums/role.enum.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/users/profile.controller.ts`](../profile.controller.ts.md)
- [`backend/src/modules/users/users.controller.ts`](../users.controller.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import type { Role } from '../../../common/enums/role.enum.ts';
```

ดึงชนิดข้อมูล Role มาใช้ — จากไฟล์ role.enum.ts

**บรรทัด 3**

```ts
/** แก้ไขบัญชี (ส่งเฉพาะช่องที่เปลี่ยน) */
```

คอมเมนต์: แก้ไขบัญชี (ส่งเฉพาะช่องที่เปลี่ยน)

**บรรทัด 4**

```ts
export class UpdateUserDto {
```

เริ่มประกาศ class UpdateUserDto (แบบฟอร์มข้อมูล) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 5**

```ts
  username?: string;
```

username — ชื่อที่ใช้ล็อกอิน (ข้อความ, ไม่บังคับ)

**บรรทัด 6**

```ts
  role?: Role;
```

role — บทบาท (ชนิด Role, ไม่บังคับ)

**บรรทัด 7**

```ts
  firstName?: string;
```

firstName — ชื่อ (ข้อความ, ไม่บังคับ)

**บรรทัด 8**

```ts
  lastName?: string;
```

lastName — นามสกุล (ข้อความ, ไม่บังคับ)

**บรรทัด 9**

```ts
  empId?: string;
```

empId — รหัสพนักงาน (ข้อความ, ไม่บังคับ)

**บรรทัด 10**

```ts
  jobTitle?: string;
```

jobTitle — ตำแหน่ง (ข้อความ, ไม่บังคับ)

**บรรทัด 11**

```ts
  company?: string;
```

company — บริษัท (ข้อความ, ไม่บังคับ)

**บรรทัด 12**

```ts
  avatar?: string;
```

avatar — รูปโปรไฟล์ (ข้อความ, ไม่บังคับ)

**บรรทัด 13**

```ts
  active?: boolean;
```

active — ใช้งานได้ไหม (จริง/เท็จ, ไม่บังคับ)

**บรรทัด 14**

```ts
}
```

ปิด class / รูปร่างข้อมูล
