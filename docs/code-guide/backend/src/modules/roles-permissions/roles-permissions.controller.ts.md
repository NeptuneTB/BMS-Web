# `backend/src/modules/roles-permissions/roles-permissions.controller.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/roles-permissions/`](README.md) · ไฟล์จริง: [`backend/src/modules/roles-permissions/roles-permissions.controller.ts`](../../../../../../backend/src/modules/roles-permissions/roles-permissions.controller.ts)

## ไฟล์นี้ทำอะไร

ประตูรับคำขอจากหน้าเว็บของ "บทบาทและสิทธิ์" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/roles-permissions/dto/create-roles-permissions.dto.ts`](dto/create-roles-permissions.dto.ts.md)
- [`backend/src/modules/roles-permissions/dto/query-roles-permissions.dto.ts`](dto/query-roles-permissions.dto.ts.md)
- [`backend/src/modules/roles-permissions/dto/update-roles-permissions.dto.ts`](dto/update-roles-permissions.dto.ts.md)
- [`backend/src/modules/roles-permissions/roles-permissions.service.ts`](roles-permissions.service.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/roles-permissions/roles-permissions.module.ts`](roles-permissions.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Body, Controller, Delete, Get, Param, Patch, Post, Put, Query } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Body, Controller, Delete, Get, Param, Patch, Post, Put, Query

**บรรทัด 2**

```ts
import { RolesPermissionsService } from './roles-permissions.service.ts';
```

ดึง RolesPermissionsService (ตัวทำงาน) มาใช้ — จากไฟล์ roles-permissions.service.ts

**บรรทัด 3**

```ts
import { CreateRolesPermissionsDto } from './dto/create-roles-permissions.dto.ts';
```

ดึง CreateRolesPermissionsDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ create-roles-permissions.dto.ts

**บรรทัด 4**

```ts
import { UpdateRolesPermissionsDto } from './dto/update-roles-permissions.dto.ts';
```

ดึง UpdateRolesPermissionsDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ update-roles-permissions.dto.ts

**บรรทัด 5**

```ts
import { QueryRolesPermissionsDto } from './dto/query-roles-permissions.dto.ts';
```

ดึง QueryRolesPermissionsDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ query-roles-permissions.dto.ts

**บรรทัด 7**

```ts
/** Role / Permission / Data Scope (RBAC) — /roles */
```

คอมเมนต์: Role / Permission / Data Scope (RBAC) — /roles

**บรรทัด 8**

```ts
@Controller('roles')
```

ป้าย @Controller — ทุก URL ของตัวรับคำขอนี้ขึ้นต้นด้วย /api/v1/roles

**บรรทัด 9**

```ts
export class RolesPermissionsController {
```

เริ่มประกาศ class RolesPermissionsController (ตัวรับคำขอ) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 10**

```ts
  constructor(private readonly service: RolesPermissionsService) {}
```

ขอใช้ RolesPermissionsService (ตัวทำงาน) เก็บไว้ในชื่อ service — NestJS ส่งมาให้เองอัตโนมัติ

**บรรทัด 12**

```ts
  /** รายการ */
```

คอมเมนต์: รายการ

**บรรทัด 13**

```ts
  @Get()
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/roles

**บรรทัด 14–16**

```ts
  findAll(@Query() query: QueryRolesPermissionsDto) {
    // TODO
  }
```

ฟังก์ชัน findAll รับ ตัวกรองจากส่วน ?... ของ URL
- บรรทัด 15: ยังไม่ได้ทำ (TODO)
- บรรทัด 16: ปิดฟังก์ชัน

**บรรทัด 18**

```ts
  /** รายละเอียด */
```

คอมเมนต์: รายละเอียด

**บรรทัด 19**

```ts
  @Get(':id')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/roles/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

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
  /** สร้าง */
```

คอมเมนต์: สร้าง

**บรรทัด 25**

```ts
  @Post()
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/roles

**บรรทัด 26–28**

```ts
  create(@Body() dto: CreateRolesPermissionsDto) {
    // TODO
  }
```

ฟังก์ชัน create รับ ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 27: ยังไม่ได้ทำ (TODO)
- บรรทัด 28: ปิดฟังก์ชัน

**บรรทัด 30**

```ts
  /** แก้ไข */
```

คอมเมนต์: แก้ไข

**บรรทัด 31**

```ts
  @Patch(':id')
```

ป้าย @Patch — ฟังก์ชันถัดไปรับคำขอชนิด PATCH (ขอแก้ข้อมูล) ที่ /api/v1/roles/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 32–34**

```ts
  update(@Param('id') id: string, @Body() dto: UpdateRolesPermissionsDto) {
    // TODO
  }
```

ฟังก์ชัน update รับ รหัส จาก URL, ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 33: ยังไม่ได้ทำ (TODO)
- บรรทัด 34: ปิดฟังก์ชัน

**บรรทัด 36**

```ts
  /** ลบ */
```

คอมเมนต์: ลบ

**บรรทัด 37**

```ts
  @Delete(':id')
```

ป้าย @Delete — ฟังก์ชันถัดไปรับคำขอชนิด DELETE (ขอลบ) ที่ /api/v1/roles/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 38–40**

```ts
  remove(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน remove รับ รหัส จาก URL
- บรรทัด 39: ยังไม่ได้ทำ (TODO)
- บรรทัด 40: ปิดฟังก์ชัน

**บรรทัด 42**

```ts
  /** permission ทั้งหมด */
```

คอมเมนต์: permission ทั้งหมด

**บรรทัด 43**

```ts
  @Get('permissions/all')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/roles/permissions/all

**บรรทัด 44–46**

```ts
  listPermissions() {
    // TODO
  }
```

ฟังก์ชัน listPermissions
- บรรทัด 45: ยังไม่ได้ทำ (TODO)
- บรรทัด 46: ปิดฟังก์ชัน

**บรรทัด 48**

```ts
  /** กำหนด permission */
```

คอมเมนต์: กำหนด permission

**บรรทัด 49**

```ts
  @Put(':id/permissions')
```

ป้าย @Put — ฟังก์ชันถัดไปรับคำขอชนิด PUT (ขอแทนข้อมูล) ที่ /api/v1/roles/:id/permissions (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 50–52**

```ts
  setRolePermissions(@Param('id') id: string, @Body() dto: UpdateRolesPermissionsDto) {
    // TODO
  }
```

ฟังก์ชัน setRolePermissions รับ รหัส จาก URL, ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 51: ยังไม่ได้ทำ (TODO)
- บรรทัด 52: ปิดฟังก์ชัน

**บรรทัด 53**

```ts
}
```

ปิด class / รูปร่างข้อมูล
