# `backend/src/modules/users/profile.controller.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/users/`](README.md) · ไฟล์จริง: [`backend/src/modules/users/profile.controller.ts`](../../../../../../backend/src/modules/users/profile.controller.ts)

## ไฟล์นี้ทำอะไร

ประตูรับคำขอของหน้า My Account (/profile): ดู/แก้ข้อมูลตัวเอง เปลี่ยนรหัสผ่าน

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/users/dto/change-password.dto.ts`](dto/change-password.dto.ts.md)
- [`backend/src/modules/users/dto/update-user.dto.ts`](dto/update-user.dto.ts.md)
- [`backend/src/modules/users/users.service.ts`](users.service.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/users/users.module.ts`](users.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Body, Controller, Get, Patch, Post } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Body, Controller, Get, Patch, Post

**บรรทัด 2**

```ts
import { UsersService } from './users.service.ts';
```

ดึง UsersService (ตัวทำงาน) มาใช้ — จากไฟล์ users.service.ts

**บรรทัด 3**

```ts
import { UpdateUserDto } from './dto/update-user.dto.ts';
```

ดึง UpdateUserDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ update-user.dto.ts

**บรรทัด 4**

```ts
import { ChangePasswordDto } from './dto/change-password.dto.ts';
```

ดึง ChangePasswordDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ change-password.dto.ts

**บรรทัด 6**

```ts
/** My User: Edit profile + Change password (ทุกบทบาท) */
```

คอมเมนต์: My User: Edit profile + Change password (ทุกบทบาท)

**บรรทัด 7**

```ts
@Controller('profile')
```

ป้าย @Controller — ทุก URL ของตัวรับคำขอนี้ขึ้นต้นด้วย /api/v1/profile

**บรรทัด 8**

```ts
export class ProfileController {
```

เริ่มประกาศ class ProfileController (ตัวรับคำขอ) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 9**

```ts
  constructor(private readonly service: UsersService) {}
```

ขอใช้ UsersService (ตัวทำงาน) เก็บไว้ในชื่อ service — NestJS ส่งมาให้เองอัตโนมัติ

**บรรทัด 11**

```ts
  /** ข้อมูลโปรไฟล์ตัวเอง */
```

คอมเมนต์: ข้อมูลโปรไฟล์ตัวเอง

**บรรทัด 12**

```ts
  @Get()
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/profile

**บรรทัด 13–15**

```ts
  getProfile() {
    // TODO
  }
```

ฟังก์ชัน getProfile
- บรรทัด 14: ยังไม่ได้ทำ (TODO)
- บรรทัด 15: ปิดฟังก์ชัน

**บรรทัด 17**

```ts
  /** แก้ไขโปรไฟล์ */
```

คอมเมนต์: แก้ไขโปรไฟล์

**บรรทัด 18**

```ts
  @Patch()
```

ป้าย @Patch — ฟังก์ชันถัดไปรับคำขอชนิด PATCH (ขอแก้ข้อมูล) ที่ /api/v1/profile

**บรรทัด 19–21**

```ts
  updateProfile(@Body() dto: UpdateUserDto) {
    // TODO
  }
```

ฟังก์ชัน updateProfile รับ ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 20: ยังไม่ได้ทำ (TODO)
- บรรทัด 21: ปิดฟังก์ชัน

**บรรทัด 23**

```ts
  /** อัปโหลดรูปโปรไฟล์ */
```

คอมเมนต์: อัปโหลดรูปโปรไฟล์

**บรรทัด 24**

```ts
  @Post('avatar')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/profile/avatar

**บรรทัด 25–27**

```ts
  uploadAvatar() {
    // TODO
  }
```

ฟังก์ชัน uploadAvatar
- บรรทัด 26: ยังไม่ได้ทำ (TODO)
- บรรทัด 27: ปิดฟังก์ชัน

**บรรทัด 29**

```ts
  /** เปลี่ยนรหัสผ่าน */
```

คอมเมนต์: เปลี่ยนรหัสผ่าน

**บรรทัด 30**

```ts
  @Post('change-password')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/profile/change-password

**บรรทัด 31–33**

```ts
  changePassword(@Body() dto: ChangePasswordDto) {
    // TODO
  }
```

ฟังก์ชัน changePassword รับ ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 32: ยังไม่ได้ทำ (TODO)
- บรรทัด 33: ปิดฟังก์ชัน

**บรรทัด 34**

```ts
}
```

ปิด class / รูปร่างข้อมูล
