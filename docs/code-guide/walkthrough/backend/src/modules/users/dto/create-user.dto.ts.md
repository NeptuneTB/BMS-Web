# `backend/src/modules/users/dto/create-user.dto.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/users/dto/create-user.dto.ts`](../../../../../../../../backend/src/modules/users/dto/create-user.dto.ts) · [กลับหน้ารวม](../../../../../README.md)

## ภาพรวม

แบบฟอร์มข้อมูล (DTO) ของ "บัญชีผู้ใช้" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (13 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 14**

```ts
import type { Role } from '../../../common/enums/role.enum.ts';
```

ดึงชนิดข้อมูล Role มาใช้ — จากไฟล์ role.enum.ts

**บรรทัด 16**

```ts
/** เพิ่มบัญชีใหม่ */
```

คอมเมนต์: เพิ่มบัญชีใหม่

**บรรทัด 17**

```ts
export class CreateUserDto {
```

เริ่มประกาศ class CreateUserDto (แบบฟอร์มข้อมูล) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 18**

```ts
  username: string;
```

username — ชื่อที่ใช้ล็อกอิน (ข้อความ)

**บรรทัด 19**

```ts
  password: string;
```

password — รหัสผ่าน (ข้อความ)

**บรรทัด 20**

```ts
  role: Role;
```

role — บทบาท (ชนิด Role)

**บรรทัด 21**

```ts
  firstName?: string;
```

firstName — ชื่อ (ข้อความ, ไม่บังคับ)

**บรรทัด 22**

```ts
  lastName?: string;
```

lastName — นามสกุล (ข้อความ, ไม่บังคับ)

**บรรทัด 23**

```ts
  empId?: string;
```

empId — รหัสพนักงาน (ข้อความ, ไม่บังคับ)

**บรรทัด 24**

```ts
  jobTitle?: string;
```

jobTitle — ตำแหน่ง (ข้อความ, ไม่บังคับ)

**บรรทัด 25**

```ts
  company?: string;
```

company — บริษัท (ข้อความ, ไม่บังคับ)

**บรรทัด 26**

```ts
}
```

ปิด class / รูปร่างข้อมูล
