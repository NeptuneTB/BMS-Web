# `backend/src/modules/roles-permissions/roles-permissions.service.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/roles-permissions/`](README.md) · ไฟล์จริง: [`backend/src/modules/roles-permissions/roles-permissions.service.ts`](../../../../../../backend/src/modules/roles-permissions/roles-permissions.service.ts)

## ไฟล์นี้ทำอะไร

ตัวทำงานหลักของ "บทบาทและสิทธิ์" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/roles-permissions/roles-permissions.controller.ts`](roles-permissions.controller.ts.md)
- [`backend/src/modules/roles-permissions/roles-permissions.module.ts`](roles-permissions.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Injectable

**บรรทัด 3**

```ts
/** Role / Permission / Data Scope (RBAC) */
```

คอมเมนต์: Role / Permission / Data Scope (RBAC)

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable — ให้ NestJS สร้างตัวนี้และส่งต่อให้ส่วนอื่นใช้ได้

**บรรทัด 5**

```ts
export class RolesPermissionsService {
```

เริ่มประกาศ class RolesPermissionsService (ตัวทำงาน) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 6**

```ts
  /** รายการ */
```

คอมเมนต์: รายการ

**บรรทัด 7–9**

```ts
  async findAll(query: unknown) {
    // TODO
  }
```

ฟังก์ชัน findAll รับ ตัวกรอง (ทำงานแบบรอผล)
- บรรทัด 8: ยังไม่ได้ทำ (TODO)
- บรรทัด 9: ปิดฟังก์ชัน

**บรรทัด 11**

```ts
  /** รายละเอียด */
```

คอมเมนต์: รายละเอียด

**บรรทัด 12–14**

```ts
  async findOne(id: string) {
    // TODO
  }
```

ฟังก์ชัน findOne รับ รหัส (ทำงานแบบรอผล)
- บรรทัด 13: ยังไม่ได้ทำ (TODO)
- บรรทัด 14: ปิดฟังก์ชัน

**บรรทัด 16**

```ts
  /** สร้าง */
```

คอมเมนต์: สร้าง

**บรรทัด 17–19**

```ts
  async create(dto: unknown, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน create รับ ข้อมูลที่ส่งมา, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 18: ยังไม่ได้ทำ (TODO)
- บรรทัด 19: ปิดฟังก์ชัน

**บรรทัด 21**

```ts
  /** แก้ไข */
```

คอมเมนต์: แก้ไข

**บรรทัด 22–24**

```ts
  async update(id: string, dto: unknown, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน update รับ รหัส, ข้อมูลที่ส่งมา, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 23: ยังไม่ได้ทำ (TODO)
- บรรทัด 24: ปิดฟังก์ชัน

**บรรทัด 26**

```ts
  /** ลบ */
```

คอมเมนต์: ลบ

**บรรทัด 27–29**

```ts
  async remove(id: string, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน remove รับ รหัส, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 28: ยังไม่ได้ทำ (TODO)
- บรรทัด 29: ปิดฟังก์ชัน

**บรรทัด 31**

```ts
  /** permission ทั้งหมด */
```

คอมเมนต์: permission ทั้งหมด

**บรรทัด 32–34**

```ts
  async listPermissions() {
    // TODO
  }
```

ฟังก์ชัน listPermissions (ทำงานแบบรอผล)
- บรรทัด 33: ยังไม่ได้ทำ (TODO)
- บรรทัด 34: ปิดฟังก์ชัน

**บรรทัด 36**

```ts
  /** กำหนด permission ให้ role */
```

คอมเมนต์: กำหนด permission ให้ role

**บรรทัด 37–39**

```ts
  async setRolePermissions(roleId: string, permissions: string[]) {
    // TODO
  }
```

ฟังก์ชัน setRolePermissions รับ รหัสบทบาท, รายการสิทธิ์ (ทำงานแบบรอผล)
- บรรทัด 38: ยังไม่ได้ทำ (TODO)
- บรรทัด 39: ปิดฟังก์ชัน

**บรรทัด 41**

```ts
  /** ผูก role + data scope ให้ผู้ใช้ */
```

คอมเมนต์: ผูก role + data scope ให้ผู้ใช้

**บรรทัด 42–44**

```ts
  async assignUserRole(userId: string, roleId: string, scope: unknown) {
    // TODO
  }
```

ฟังก์ชัน assignUserRole รับ รหัสผู้ใช้, รหัสบทบาท, scope (ทำงานแบบรอผล)
- บรรทัด 43: ยังไม่ได้ทำ (TODO)
- บรรทัด 44: ปิดฟังก์ชัน

**บรรทัด 46**

```ts
  /** permission รวมของผู้ใช้ */
```

คอมเมนต์: permission รวมของผู้ใช้

**บรรทัด 47–49**

```ts
  async getEffectivePermissions(userId: string) {
    // TODO
  }
```

ฟังก์ชัน getEffectivePermissions รับ รหัสผู้ใช้ (ทำงานแบบรอผล)
- บรรทัด 48: ยังไม่ได้ทำ (TODO)
- บรรทัด 49: ปิดฟังก์ชัน

**บรรทัด 50**

```ts
}
```

ปิด class / รูปร่างข้อมูล
