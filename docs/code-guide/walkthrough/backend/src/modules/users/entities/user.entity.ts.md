# `backend/src/modules/users/entities/user.entity.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/users/entities/user.entity.ts`](../../../../../../../../backend/src/modules/users/entities/user.entity.ts) · [กลับหน้ารวม](../../../../../README.md)

## ภาพรวม

รูปร่างข้อมูลของ "บัญชีผู้ใช้" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (13 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 14**

```ts
import type { Role } from '../../../common/enums/role.enum.ts';
```

ดึงชนิดข้อมูล Role มาใช้ — จากไฟล์ role.enum.ts

**บรรทัด 16**

```ts
/** บัญชีผู้ใช้ (Super Admin / Admin / Technician / Viewer) */
```

คอมเมนต์: บัญชีผู้ใช้ (Super Admin / Admin / Technician / Viewer)

**บรรทัด 17**

```ts
export interface User {
```

เริ่มประกาศ รูปร่างข้อมูล User และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 18**

```ts
  id: string; // เช่น A001
```

id — รหัส (ข้อความ) — เช่น A001

**บรรทัด 19**

```ts
  username: string;
```

username — ชื่อที่ใช้ล็อกอิน (ข้อความ)

**บรรทัด 20**

```ts
  passwordHash: string;
```

passwordHash — รหัสผ่านที่แปลงเป็น hash แล้ว (ไม่ใช่รหัสจริง) (ข้อความ)

**บรรทัด 21**

```ts
  role: Role;
```

role — บทบาท (ชนิด Role)

**บรรทัด 22**

```ts
  firstName: string;
```

firstName — ชื่อ (ข้อความ)

**บรรทัด 23**

```ts
  lastName: string;
```

lastName — นามสกุล (ข้อความ)

**บรรทัด 24**

```ts
  empId: string;
```

empId — รหัสพนักงาน (ข้อความ)

**บรรทัด 25**

```ts
  jobTitle: string;
```

jobTitle — ตำแหน่ง (ข้อความ)

**บรรทัด 26**

```ts
  company: string;
```

company — บริษัท (ข้อความ)

**บรรทัด 27**

```ts
  avatar: string;
```

avatar — รูปโปรไฟล์ (ข้อความ)

**บรรทัด 28**

```ts
  active: boolean; // false = ถูกระงับ
```

active — ใช้งานได้ไหม (จริง/เท็จ) — false = ถูกระงับ

**บรรทัด 29**

```ts
}
```

ปิด class / รูปร่างข้อมูล
