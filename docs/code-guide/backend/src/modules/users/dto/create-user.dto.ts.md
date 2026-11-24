# `backend/src/modules/users/dto/create-user.dto.ts`

> [หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/users/dto/`](README.md) · ไฟล์จริง: [`backend/src/modules/users/dto/create-user.dto.ts`](../../../../../../../backend/src/modules/users/dto/create-user.dto.ts)

## ไฟล์นี้ทำอะไร

แบบฟอร์มข้อมูล (DTO) ของ "บัญชีผู้ใช้" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/common/enums/role.enum.ts`](../../../common/enums/role.enum.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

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
/** เพิ่มบัญชีใหม่ */
```

คอมเมนต์: เพิ่มบัญชีใหม่

**บรรทัด 4**

```ts
export class CreateUserDto {
```

เริ่มประกาศ class CreateUserDto (แบบฟอร์มข้อมูล) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 5**

```ts
  username: string;
```

username — ชื่อที่ใช้ล็อกอิน (ข้อความ)

**บรรทัด 6**

```ts
  password: string;
```

password — รหัสผ่าน (ข้อความ)

**บรรทัด 7**

```ts
  role: Role;
```

role — บทบาท (ชนิด Role)

**บรรทัด 8**

```ts
  firstName?: string;
```

firstName — ชื่อ (ข้อความ, ไม่บังคับ)

**บรรทัด 9**

```ts
  lastName?: string;
```

lastName — นามสกุล (ข้อความ, ไม่บังคับ)

**บรรทัด 10**

```ts
  empId?: string;
```

empId — รหัสพนักงาน (ข้อความ, ไม่บังคับ)

**บรรทัด 11**

```ts
  jobTitle?: string;
```

jobTitle — ตำแหน่ง (ข้อความ, ไม่บังคับ)

**บรรทัด 12**

```ts
  company?: string;
```

company — บริษัท (ข้อความ, ไม่บังคับ)

**บรรทัด 13**

```ts
}
```

ปิด class / รูปร่างข้อมูล
