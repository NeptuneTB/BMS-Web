# `backend/src/modules/users/users.controller.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/users/`](README.md) · ไฟล์จริง: [`backend/src/modules/users/users.controller.ts`](../../../../../../backend/src/modules/users/users.controller.ts)

## ไฟล์นี้ทำอะไร

ประตูรับคำขอจากหน้าเว็บของ "บัญชีผู้ใช้" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/users/dto/change-password.dto.ts`](dto/change-password.dto.ts.md)
- [`backend/src/modules/users/dto/create-user.dto.ts`](dto/create-user.dto.ts.md)
- [`backend/src/modules/users/dto/update-user.dto.ts`](dto/update-user.dto.ts.md)
- [`backend/src/modules/users/users.service.ts`](users.service.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/users/users.module.ts`](users.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Body, Controller, Delete, Get, Param, Patch, Post, Query

**บรรทัด 2**

```ts
import { UsersService } from './users.service.ts';
```

ดึง UsersService (ตัวทำงาน) มาใช้ — จากไฟล์ users.service.ts

**บรรทัด 3**

```ts
import { CreateUserDto } from './dto/create-user.dto.ts';
```

ดึง CreateUserDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ create-user.dto.ts

**บรรทัด 4**

```ts
import { UpdateUserDto } from './dto/update-user.dto.ts';
```

ดึง UpdateUserDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ update-user.dto.ts

**บรรทัด 5**

```ts
import { ResetPasswordDto } from './dto/change-password.dto.ts';
```

ดึง ResetPasswordDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ change-password.dto.ts

**บรรทัด 7**

```ts
/** จัดการบัญชีช่าง / ผู้ใช้ทั่วไป / Admin (เฉพาะ Admin) */
```

คอมเมนต์: จัดการบัญชีช่าง / ผู้ใช้ทั่วไป / Admin (เฉพาะ Admin)

**บรรทัด 8**

```ts
@Controller('users')
```

ป้าย @Controller — ทุก URL ของตัวรับคำขอนี้ขึ้นต้นด้วย /api/v1/users

**บรรทัด 9**

```ts
export class UsersController {
```

เริ่มประกาศ class UsersController (ตัวรับคำขอ) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 10**

```ts
  constructor(private readonly service: UsersService) {}
```

ขอใช้ UsersService (ตัวทำงาน) เก็บไว้ในชื่อ service — NestJS ส่งมาให้เองอัตโนมัติ

**บรรทัด 12**

```ts
  /** รายการบัญชีตามบทบาท (?role=tech|user|admin) */
```

คอมเมนต์: รายการบัญชีตามบทบาท (?role=tech|user|admin)

**บรรทัด 13**

```ts
  @Get()
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/users

**บรรทัด 14–16**

```ts
  findAll(@Query('role') role?: string) {
    // TODO
  }
```

ฟังก์ชัน findAll
- บรรทัด 15: ยังไม่ได้ทำ (TODO)
- บรรทัด 16: ปิดฟังก์ชัน

**บรรทัด 18**

```ts
  /** ดูบัญชี */
```

คอมเมนต์: ดูบัญชี

**บรรทัด 19**

```ts
  @Get(':id')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/users/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 20–22**

```ts
  findOne(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน findOne รับ รหัส จาก URL
- บรรทัด 21: ยังไม่ได้ทำ (TODO)
- บรรทัด 22: ปิดฟังก์ชัน

**บรรทัด 24**

```ts
  /** เพิ่มบัญชี */
```

คอมเมนต์: เพิ่มบัญชี

**บรรทัด 25**

```ts
  @Post()
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/users

**บรรทัด 26–28**

```ts
  create(@Body() dto: CreateUserDto) {
    // TODO
  }
```

ฟังก์ชัน create รับ ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 27: ยังไม่ได้ทำ (TODO)
- บรรทัด 28: ปิดฟังก์ชัน

**บรรทัด 30**

```ts
  /** แก้ไขบัญชี */
```

คอมเมนต์: แก้ไขบัญชี

**บรรทัด 31**

```ts
  @Patch(':id')
```

ป้าย @Patch — ฟังก์ชันถัดไปรับคำขอชนิด PATCH (ขอแก้ข้อมูล) ที่ /api/v1/users/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 32–34**

```ts
  update(@Param('id') id: string, @Body() dto: UpdateUserDto) {
    // TODO
  }
```

ฟังก์ชัน update รับ รหัส จาก URL, ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 33: ยังไม่ได้ทำ (TODO)
- บรรทัด 34: ปิดฟังก์ชัน

**บรรทัด 36**

```ts
  /** ระงับบัญชี */
```

คอมเมนต์: ระงับบัญชี

**บรรทัด 37**

```ts
  @Patch(':id/suspend')
```

ป้าย @Patch — ฟังก์ชันถัดไปรับคำขอชนิด PATCH (ขอแก้ข้อมูล) ที่ /api/v1/users/:id/suspend (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 38–40**

```ts
  suspend(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน suspend รับ รหัส จาก URL
- บรรทัด 39: ยังไม่ได้ทำ (TODO)
- บรรทัด 40: ปิดฟังก์ชัน

**บรรทัด 42**

```ts
  /** เปิดใช้งานบัญชี */
```

คอมเมนต์: เปิดใช้งานบัญชี

**บรรทัด 43**

```ts
  @Patch(':id/activate')
```

ป้าย @Patch — ฟังก์ชันถัดไปรับคำขอชนิด PATCH (ขอแก้ข้อมูล) ที่ /api/v1/users/:id/activate (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 44–46**

```ts
  activate(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน activate รับ รหัส จาก URL
- บรรทัด 45: ยังไม่ได้ทำ (TODO)
- บรรทัด 46: ปิดฟังก์ชัน

**บรรทัด 48**

```ts
  /** รีเซ็ตรหัสผ่าน */
```

คอมเมนต์: รีเซ็ตรหัสผ่าน

**บรรทัด 49**

```ts
  @Post(':id/reset-password')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/users/:id/reset-password (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 50–52**

```ts
  resetPassword(@Param('id') id: string, @Body() dto: ResetPasswordDto) {
    // TODO
  }
```

ฟังก์ชัน resetPassword รับ รหัส จาก URL, ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 51: ยังไม่ได้ทำ (TODO)
- บรรทัด 52: ปิดฟังก์ชัน

**บรรทัด 54**

```ts
  /** ลบบัญชี */
```

คอมเมนต์: ลบบัญชี

**บรรทัด 55**

```ts
  @Delete(':id')
```

ป้าย @Delete — ฟังก์ชันถัดไปรับคำขอชนิด DELETE (ขอลบ) ที่ /api/v1/users/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 56–58**

```ts
  remove(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน remove รับ รหัส จาก URL
- บรรทัด 57: ยังไม่ได้ทำ (TODO)
- บรรทัด 58: ปิดฟังก์ชัน

**บรรทัด 59**

```ts
}
```

ปิด class / รูปร่างข้อมูล
