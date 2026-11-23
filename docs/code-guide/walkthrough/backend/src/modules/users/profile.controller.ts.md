# `backend/src/modules/users/profile.controller.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/users/profile.controller.ts`](../../../../../../../backend/src/modules/users/profile.controller.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ประตูรับคำขอของหน้า My Account (/profile): ดู/แก้ข้อมูลตัวเอง เปลี่ยนรหัสผ่าน

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (15 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 16**

```ts
import { Body, Controller, Get, Patch, Post } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Body, Controller, Get, Patch, Post

**บรรทัด 17**

```ts
import { UsersService } from './users.service.ts';
```

ดึง UsersService (ตัวทำงาน) มาใช้ — จากไฟล์ users.service.ts

**บรรทัด 18**

```ts
import { UpdateUserDto } from './dto/update-user.dto.ts';
```

ดึง UpdateUserDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ update-user.dto.ts

**บรรทัด 19**

```ts
import { ChangePasswordDto } from './dto/change-password.dto.ts';
```

ดึง ChangePasswordDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ change-password.dto.ts

**บรรทัด 21**

```ts
/** My User: Edit profile + Change password (ทุกบทบาท) */
```

คอมเมนต์: My User: Edit profile + Change password (ทุกบทบาท)

**บรรทัด 22**

```ts
@Controller('profile')
```

ป้าย @Controller — ทุก URL ของตัวรับคำขอนี้ขึ้นต้นด้วย /api/v1/profile

**บรรทัด 23**

```ts
export class ProfileController {
```

เริ่มประกาศ class ProfileController (ตัวรับคำขอ) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 24**

```ts
  constructor(private readonly service: UsersService) {}
```

ขอใช้ UsersService (ตัวทำงาน) เก็บไว้ในชื่อ service — NestJS ส่งมาให้เองอัตโนมัติ

**บรรทัด 26**

```ts
  /** ข้อมูลโปรไฟล์ตัวเอง */
```

คอมเมนต์: ข้อมูลโปรไฟล์ตัวเอง

**บรรทัด 27**

```ts
  @Get()
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/profile

**บรรทัด 28–30**

```ts
  getProfile() {
    // TODO
  }
```

ฟังก์ชัน getProfile
- บรรทัด 14: ยังไม่ได้ทำ (TODO)
- บรรทัด 15: ปิดฟังก์ชัน

**บรรทัด 32**

```ts
  /** แก้ไขโปรไฟล์ */
```

คอมเมนต์: แก้ไขโปรไฟล์

**บรรทัด 33**

```ts
  @Patch()
```

ป้าย @Patch — ฟังก์ชันถัดไปรับคำขอชนิด PATCH (ขอแก้ข้อมูล) ที่ /api/v1/profile

**บรรทัด 34–36**

```ts
  updateProfile(@Body() dto: UpdateUserDto) {
    // TODO
  }
```

ฟังก์ชัน updateProfile รับ ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 20: ยังไม่ได้ทำ (TODO)
- บรรทัด 21: ปิดฟังก์ชัน

**บรรทัด 38**

```ts
  /** อัปโหลดรูปโปรไฟล์ */
```

คอมเมนต์: อัปโหลดรูปโปรไฟล์

**บรรทัด 39**

```ts
  @Post('avatar')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/profile/avatar

**บรรทัด 40–42**

```ts
  uploadAvatar() {
    // TODO
  }
```

ฟังก์ชัน uploadAvatar
- บรรทัด 26: ยังไม่ได้ทำ (TODO)
- บรรทัด 27: ปิดฟังก์ชัน

**บรรทัด 44**

```ts
  /** เปลี่ยนรหัสผ่าน */
```

คอมเมนต์: เปลี่ยนรหัสผ่าน

**บรรทัด 45**

```ts
  @Post('change-password')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/profile/change-password

**บรรทัด 46–48**

```ts
  changePassword(@Body() dto: ChangePasswordDto) {
    // TODO
  }
```

ฟังก์ชัน changePassword รับ ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 32: ยังไม่ได้ทำ (TODO)
- บรรทัด 33: ปิดฟังก์ชัน

**บรรทัด 49**

```ts
}
```

ปิด class / รูปร่างข้อมูล
