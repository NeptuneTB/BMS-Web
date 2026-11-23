# `backend/src/modules/roles-permissions/roles-permissions.service.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/roles-permissions/roles-permissions.service.ts`](../../../../../../../backend/src/modules/roles-permissions/roles-permissions.service.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ตัวทำงานหลักของ "บทบาทและสิทธิ์" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (12 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 13**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Injectable

**บรรทัด 15**

```ts
/** Role / Permission / Data Scope (RBAC) */
```

คอมเมนต์: Role / Permission / Data Scope (RBAC)

**บรรทัด 16**

```ts
@Injectable()
```

ป้าย @Injectable — ให้ NestJS สร้างตัวนี้และส่งต่อให้ส่วนอื่นใช้ได้

**บรรทัด 17**

```ts
export class RolesPermissionsService {
```

เริ่มประกาศ class RolesPermissionsService (ตัวทำงาน) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 18**

```ts
  /** รายการ */
```

คอมเมนต์: รายการ

**บรรทัด 19–21**

```ts
  async findAll(query: unknown) {
    // TODO
  }
```

ฟังก์ชัน findAll รับ ตัวกรอง (ทำงานแบบรอผล)
- บรรทัด 8: ยังไม่ได้ทำ (TODO)
- บรรทัด 9: ปิดฟังก์ชัน

**บรรทัด 23**

```ts
  /** รายละเอียด */
```

คอมเมนต์: รายละเอียด

**บรรทัด 24–26**

```ts
  async findOne(id: string) {
    // TODO
  }
```

ฟังก์ชัน findOne รับ รหัส (ทำงานแบบรอผล)
- บรรทัด 13: ยังไม่ได้ทำ (TODO)
- บรรทัด 14: ปิดฟังก์ชัน

**บรรทัด 28**

```ts
  /** สร้าง */
```

คอมเมนต์: สร้าง

**บรรทัด 29–31**

```ts
  async create(dto: unknown, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน create รับ ข้อมูลที่ส่งมา, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 18: ยังไม่ได้ทำ (TODO)
- บรรทัด 19: ปิดฟังก์ชัน

**บรรทัด 33**

```ts
  /** แก้ไข */
```

คอมเมนต์: แก้ไข

**บรรทัด 34–36**

```ts
  async update(id: string, dto: unknown, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน update รับ รหัส, ข้อมูลที่ส่งมา, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 23: ยังไม่ได้ทำ (TODO)
- บรรทัด 24: ปิดฟังก์ชัน

**บรรทัด 38**

```ts
  /** ลบ */
```

คอมเมนต์: ลบ

**บรรทัด 39–41**

```ts
  async remove(id: string, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน remove รับ รหัส, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 28: ยังไม่ได้ทำ (TODO)
- บรรทัด 29: ปิดฟังก์ชัน

**บรรทัด 43**

```ts
  /** permission ทั้งหมด */
```

คอมเมนต์: permission ทั้งหมด

**บรรทัด 44–46**

```ts
  async listPermissions() {
    // TODO
  }
```

ฟังก์ชัน listPermissions (ทำงานแบบรอผล)
- บรรทัด 33: ยังไม่ได้ทำ (TODO)
- บรรทัด 34: ปิดฟังก์ชัน

**บรรทัด 48**

```ts
  /** กำหนด permission ให้ role */
```

คอมเมนต์: กำหนด permission ให้ role

**บรรทัด 49–51**

```ts
  async setRolePermissions(roleId: string, permissions: string[]) {
    // TODO
  }
```

ฟังก์ชัน setRolePermissions รับ รหัสบทบาท, รายการสิทธิ์ (ทำงานแบบรอผล)
- บรรทัด 38: ยังไม่ได้ทำ (TODO)
- บรรทัด 39: ปิดฟังก์ชัน

**บรรทัด 53**

```ts
  /** ผูก role + data scope ให้ผู้ใช้ */
```

คอมเมนต์: ผูก role + data scope ให้ผู้ใช้

**บรรทัด 54–56**

```ts
  async assignUserRole(userId: string, roleId: string, scope: unknown) {
    // TODO
  }
```

ฟังก์ชัน assignUserRole รับ รหัสผู้ใช้, รหัสบทบาท, scope (ทำงานแบบรอผล)
- บรรทัด 43: ยังไม่ได้ทำ (TODO)
- บรรทัด 44: ปิดฟังก์ชัน

**บรรทัด 58**

```ts
  /** permission รวมของผู้ใช้ */
```

คอมเมนต์: permission รวมของผู้ใช้

**บรรทัด 59–61**

```ts
  async getEffectivePermissions(userId: string) {
    // TODO
  }
```

ฟังก์ชัน getEffectivePermissions รับ รหัสผู้ใช้ (ทำงานแบบรอผล)
- บรรทัด 48: ยังไม่ได้ทำ (TODO)
- บรรทัด 49: ปิดฟังก์ชัน

**บรรทัด 62**

```ts
}
```

ปิด class / รูปร่างข้อมูล
