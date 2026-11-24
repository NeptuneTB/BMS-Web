# `backend/src/modules/users/entities/user.entity.ts`

> [หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/users/entities/`](README.md) · ไฟล์จริง: [`backend/src/modules/users/entities/user.entity.ts`](../../../../../../../backend/src/modules/users/entities/user.entity.ts)

## ไฟล์นี้ทำอะไร

รูปร่างข้อมูลของ "บัญชีผู้ใช้" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/common/enums/role.enum.ts`](../../../common/enums/role.enum.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/common/permissions/permissions.ts`](../../../common/permissions/permissions.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import type { Role } from '../../../common/enums/role.enum.ts';
```

ดึงชนิดข้อมูล Role มาใช้ — จากไฟล์ role.enum.ts

**บรรทัด 3**

```ts
/** บัญชีผู้ใช้ (Super Admin / Admin / Technician / Viewer) */
```

คอมเมนต์: บัญชีผู้ใช้ (Super Admin / Admin / Technician / Viewer)

**บรรทัด 4**

```ts
export interface User {
```

เริ่มประกาศ รูปร่างข้อมูล User และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 5**

```ts
  id: string; // เช่น A001
```

id — รหัส (ข้อความ) — เช่น A001

**บรรทัด 6**

```ts
  username: string;
```

username — ชื่อที่ใช้ล็อกอิน (ข้อความ)

**บรรทัด 7**

```ts
  passwordHash: string;
```

passwordHash — รหัสผ่านที่แปลงเป็น hash แล้ว (ไม่ใช่รหัสจริง) (ข้อความ)

**บรรทัด 8**

```ts
  role: Role;
```

role — บทบาท (ชนิด Role)

**บรรทัด 9**

```ts
  firstName: string;
```

firstName — ชื่อ (ข้อความ)

**บรรทัด 10**

```ts
  lastName: string;
```

lastName — นามสกุล (ข้อความ)

**บรรทัด 11**

```ts
  empId: string;
```

empId — รหัสพนักงาน (ข้อความ)

**บรรทัด 12**

```ts
  jobTitle: string;
```

jobTitle — ตำแหน่ง (ข้อความ)

**บรรทัด 13**

```ts
  company: string;
```

company — บริษัท (ข้อความ)

**บรรทัด 14**

```ts
  avatar: string;
```

avatar — รูปโปรไฟล์ (ข้อความ)

**บรรทัด 15**

```ts
  active: boolean; // false = ถูกระงับ
```

active — ใช้งานได้ไหม (จริง/เท็จ) — false = ถูกระงับ

**บรรทัด 16**

```ts
}
```

ปิด class / รูปร่างข้อมูล
