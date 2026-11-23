# `backend/src/modules/auth/auth.controller.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/auth/auth.controller.ts`](../../../../../../../backend/src/modules/auth/auth.controller.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ประตูรับคำขอจากหน้าเว็บของ "การเข้าสู่ระบบ" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (15 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 16**

```ts
import { Body, Controller, Get, Post } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Body, Controller, Get, Post

**บรรทัด 17**

```ts
import { AuthService } from './auth.service.ts';
```

ดึง AuthService (ตัวทำงาน) มาใช้ — จากไฟล์ auth.service.ts

**บรรทัด 18**

```ts
import { LoginDto } from './dto/login.dto.ts';
```

ดึง LoginDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ login.dto.ts

**บรรทัด 20**

```ts
/** POST /auth/login, /auth/logout, GET /auth/me */
```

คอมเมนต์: POST /auth/login, /auth/logout, GET /auth/me

**บรรทัด 21**

```ts
@Controller('auth')
```

ป้าย @Controller — ทุก URL ของตัวรับคำขอนี้ขึ้นต้นด้วย /api/v1/auth

**บรรทัด 22**

```ts
export class AuthController {
```

เริ่มประกาศ class AuthController (ตัวรับคำขอ) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 23**

```ts
  constructor(private readonly service: AuthService) {}
```

ขอใช้ AuthService (ตัวทำงาน) เก็บไว้ในชื่อ service — NestJS ส่งมาให้เองอัตโนมัติ

**บรรทัด 25**

```ts
  /** เข้าสู่ระบบ */
```

คอมเมนต์: เข้าสู่ระบบ

**บรรทัด 26**

```ts
  @Post('login')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/auth/login

**บรรทัด 27–29**

```ts
  login(@Body() dto: LoginDto) {
    // TODO
  }
```

ฟังก์ชัน login รับ ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 13: ยังไม่ได้ทำ (TODO)
- บรรทัด 14: ปิดฟังก์ชัน

**บรรทัด 31**

```ts
  /** ออกจากระบบ */
```

คอมเมนต์: ออกจากระบบ

**บรรทัด 32**

```ts
  @Post('logout')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/auth/logout

**บรรทัด 33–35**

```ts
  logout() {
    // TODO
  }
```

ฟังก์ชัน logout
- บรรทัด 19: ยังไม่ได้ทำ (TODO)
- บรรทัด 20: ปิดฟังก์ชัน

**บรรทัด 37**

```ts
  /** บัญชีที่ล็อกอินอยู่ */
```

คอมเมนต์: บัญชีที่ล็อกอินอยู่

**บรรทัด 38**

```ts
  @Get('me')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/auth/me

**บรรทัด 39–41**

```ts
  me() {
    // TODO
  }
```

ฟังก์ชัน me
- บรรทัด 25: ยังไม่ได้ทำ (TODO)
- บรรทัด 26: ปิดฟังก์ชัน

**บรรทัด 42**

```ts
}
```

ปิด class / รูปร่างข้อมูล
