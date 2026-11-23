# `backend/src/modules/users/users.controller.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/users/users.controller.ts`](../../../../../../../backend/src/modules/users/users.controller.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ประตูรับคำขอจากหน้าเว็บของ "บัญชีผู้ใช้" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (17 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 18**

```ts
import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Body, Controller, Delete, Get, Param, Patch, Post, Query

**บรรทัด 19**

```ts
import { UsersService } from './users.service.ts';
```

ดึง UsersService (ตัวทำงาน) มาใช้ — จากไฟล์ users.service.ts

**บรรทัด 20**

```ts
import { CreateUserDto } from './dto/create-user.dto.ts';
```

ดึง CreateUserDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ create-user.dto.ts

**บรรทัด 21**

```ts
import { UpdateUserDto } from './dto/update-user.dto.ts';
```

ดึง UpdateUserDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ update-user.dto.ts

**บรรทัด 22**

```ts
import { ResetPasswordDto } from './dto/change-password.dto.ts';
```

ดึง ResetPasswordDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ change-password.dto.ts

**บรรทัด 24**

```ts
/** จัดการบัญชีช่าง / ผู้ใช้ทั่วไป / Admin (เฉพาะ Admin) */
```

คอมเมนต์: จัดการบัญชีช่าง / ผู้ใช้ทั่วไป / Admin (เฉพาะ Admin)

**บรรทัด 25**

```ts
@Controller('users')
```

ป้าย @Controller — ทุก URL ของตัวรับคำขอนี้ขึ้นต้นด้วย /api/v1/users

**บรรทัด 26**

```ts
export class UsersController {
```

เริ่มประกาศ class UsersController (ตัวรับคำขอ) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 27**

```ts
  constructor(private readonly service: UsersService) {}
```

ขอใช้ UsersService (ตัวทำงาน) เก็บไว้ในชื่อ service — NestJS ส่งมาให้เองอัตโนมัติ

**บรรทัด 29**

```ts
  /** รายการบัญชีตามบทบาท (?role=tech|user|admin) */
```

คอมเมนต์: รายการบัญชีตามบทบาท (?role=tech|user|admin)

**บรรทัด 30**

```ts
  @Get()
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/users

**บรรทัด 31–33**

```ts
  findAll(@Query('role') role?: string) {
    // TODO
  }
```

ฟังก์ชัน findAll
- บรรทัด 15: ยังไม่ได้ทำ (TODO)
- บรรทัด 16: ปิดฟังก์ชัน

**บรรทัด 35**

```ts
  /** ดูบัญชี */
```

คอมเมนต์: ดูบัญชี

**บรรทัด 36**

```ts
  @Get(':id')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/users/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 37–39**

```ts
  findOne(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน findOne รับ รหัส จาก URL
- บรรทัด 21: ยังไม่ได้ทำ (TODO)
- บรรทัด 22: ปิดฟังก์ชัน

**บรรทัด 41**

```ts
  /** เพิ่มบัญชี */
```

คอมเมนต์: เพิ่มบัญชี

**บรรทัด 42**

```ts
  @Post()
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/users

**บรรทัด 43–45**

```ts
  create(@Body() dto: CreateUserDto) {
    // TODO
  }
```

ฟังก์ชัน create รับ ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 27: ยังไม่ได้ทำ (TODO)
- บรรทัด 28: ปิดฟังก์ชัน

**บรรทัด 47**

```ts
  /** แก้ไขบัญชี */
```

คอมเมนต์: แก้ไขบัญชี

**บรรทัด 48**

```ts
  @Patch(':id')
```

ป้าย @Patch — ฟังก์ชันถัดไปรับคำขอชนิด PATCH (ขอแก้ข้อมูล) ที่ /api/v1/users/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 49–51**

```ts
  update(@Param('id') id: string, @Body() dto: UpdateUserDto) {
    // TODO
  }
```

ฟังก์ชัน update รับ รหัส จาก URL, ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 33: ยังไม่ได้ทำ (TODO)
- บรรทัด 34: ปิดฟังก์ชัน

**บรรทัด 53**

```ts
  /** ระงับบัญชี */
```

คอมเมนต์: ระงับบัญชี

**บรรทัด 54**

```ts
  @Patch(':id/suspend')
```

ป้าย @Patch — ฟังก์ชันถัดไปรับคำขอชนิด PATCH (ขอแก้ข้อมูล) ที่ /api/v1/users/:id/suspend (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 55–57**

```ts
  suspend(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน suspend รับ รหัส จาก URL
- บรรทัด 39: ยังไม่ได้ทำ (TODO)
- บรรทัด 40: ปิดฟังก์ชัน

**บรรทัด 59**

```ts
  /** เปิดใช้งานบัญชี */
```

คอมเมนต์: เปิดใช้งานบัญชี

**บรรทัด 60**

```ts
  @Patch(':id/activate')
```

ป้าย @Patch — ฟังก์ชันถัดไปรับคำขอชนิด PATCH (ขอแก้ข้อมูล) ที่ /api/v1/users/:id/activate (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 61–63**

```ts
  activate(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน activate รับ รหัส จาก URL
- บรรทัด 45: ยังไม่ได้ทำ (TODO)
- บรรทัด 46: ปิดฟังก์ชัน

**บรรทัด 65**

```ts
  /** รีเซ็ตรหัสผ่าน */
```

คอมเมนต์: รีเซ็ตรหัสผ่าน

**บรรทัด 66**

```ts
  @Post(':id/reset-password')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/users/:id/reset-password (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 67–69**

```ts
  resetPassword(@Param('id') id: string, @Body() dto: ResetPasswordDto) {
    // TODO
  }
```

ฟังก์ชัน resetPassword รับ รหัส จาก URL, ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 51: ยังไม่ได้ทำ (TODO)
- บรรทัด 52: ปิดฟังก์ชัน

**บรรทัด 71**

```ts
  /** ลบบัญชี */
```

คอมเมนต์: ลบบัญชี

**บรรทัด 72**

```ts
  @Delete(':id')
```

ป้าย @Delete — ฟังก์ชันถัดไปรับคำขอชนิด DELETE (ขอลบ) ที่ /api/v1/users/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 73–75**

```ts
  remove(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน remove รับ รหัส จาก URL
- บรรทัด 57: ยังไม่ได้ทำ (TODO)
- บรรทัด 58: ปิดฟังก์ชัน

**บรรทัด 76**

```ts
}
```

ปิด class / รูปร่างข้อมูล
