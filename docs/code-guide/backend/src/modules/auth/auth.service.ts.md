# `backend/src/modules/auth/auth.service.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/auth/`](README.md) · ไฟล์จริง: [`backend/src/modules/auth/auth.service.ts`](../../../../../../backend/src/modules/auth/auth.service.ts)

## ไฟล์นี้ทำอะไร

ตัวทำงานหลักของ "การเข้าสู่ระบบ" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/auth/auth.controller.ts`](auth.controller.ts.md)
- [`backend/src/modules/auth/auth.module.ts`](auth.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Injectable

**บรรทัด 3**

```ts
/** เข้าสู่ระบบ / ออกจากระบบ / สลับบัญชี */
```

คอมเมนต์: เข้าสู่ระบบ / ออกจากระบบ / สลับบัญชี

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable — ให้ NestJS สร้างตัวนี้และส่งต่อให้ส่วนอื่นใช้ได้

**บรรทัด 5**

```ts
export class AuthService {
```

เริ่มประกาศ class AuthService (ตัวทำงาน) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 6**

```ts
  /** ตรวจ username/password และบัญชีไม่ถูกระงับ แล้วออก token */
```

คอมเมนต์: ตรวจ username/password และบัญชีไม่ถูกระงับ แล้วออก token

**บรรทัด 7–9**

```ts
  async login(username: string, password: string) {
    // TODO
  }
```

ฟังก์ชัน login รับ ชื่อผู้ใช้, รหัสผ่าน (ทำงานแบบรอผล)
- บรรทัด 8: ยังไม่ได้ทำ (TODO)
- บรรทัด 9: ปิดฟังก์ชัน

**บรรทัด 11**

```ts
  /** ออกจากระบบ (ยกเลิก token/session) */
```

คอมเมนต์: ออกจากระบบ (ยกเลิก token/session)

**บรรทัด 12–14**

```ts
  async logout(accountId: string) {
    // TODO
  }
```

ฟังก์ชัน logout รับ accountId (ทำงานแบบรอผล)
- บรรทัด 13: ยังไม่ได้ทำ (TODO)
- บรรทัด 14: ปิดฟังก์ชัน

**บรรทัด 16**

```ts
  /** ตรวจ token แล้วคืนบัญชีที่ล็อกอิน */
```

คอมเมนต์: ตรวจ token แล้วคืนบัญชีที่ล็อกอิน

**บรรทัด 17–19**

```ts
  async validateToken(token: string) {
    // TODO
  }
```

ฟังก์ชัน validateToken รับ token (ทำงานแบบรอผล)
- บรรทัด 18: ยังไม่ได้ทำ (TODO)
- บรรทัด 19: ปิดฟังก์ชัน

**บรรทัด 21**

```ts
  /** ข้อมูลบัญชีที่ล็อกอินอยู่ */
```

คอมเมนต์: ข้อมูลบัญชีที่ล็อกอินอยู่

**บรรทัด 22–24**

```ts
  async me(accountId: string) {
    // TODO
  }
```

ฟังก์ชัน me รับ accountId (ทำงานแบบรอผล)
- บรรทัด 23: ยังไม่ได้ทำ (TODO)
- บรรทัด 24: ปิดฟังก์ชัน

**บรรทัด 25**

```ts
}
```

ปิด class / รูปร่างข้อมูล
