# `backend/src/modules/users/users.service.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/users/`](README.md) · ไฟล์จริง: [`backend/src/modules/users/users.service.ts`](../../../../../../backend/src/modules/users/users.service.ts)

## ไฟล์นี้ทำอะไร

ตัวทำงานหลักของ "บัญชีผู้ใช้" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/users/profile.controller.ts`](profile.controller.ts.md)
- [`backend/src/modules/users/users.controller.ts`](users.controller.ts.md)
- [`backend/src/modules/users/users.module.ts`](users.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Injectable

**บรรทัด 3**

```ts
/** จัดการบัญชีผู้ใช้ทั้งหมด */
```

คอมเมนต์: จัดการบัญชีผู้ใช้ทั้งหมด

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable — ให้ NestJS สร้างตัวนี้และส่งต่อให้ส่วนอื่นใช้ได้

**บรรทัด 5**

```ts
export class UsersService {
```

เริ่มประกาศ class UsersService (ตัวทำงาน) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 6**

```ts
  /** รายการบัญชี (กรองตามบทบาทได้) */
```

คอมเมนต์: รายการบัญชี (กรองตามบทบาทได้)

**บรรทัด 7–9**

```ts
  async findAll(role?: string) {
    // TODO
  }
```

ฟังก์ชัน findAll รับ role (ทำงานแบบรอผล)
- บรรทัด 8: ยังไม่ได้ทำ (TODO)
- บรรทัด 9: ปิดฟังก์ชัน

**บรรทัด 11**

```ts
  /** ค้นบัญชีจาก id */
```

คอมเมนต์: ค้นบัญชีจาก id

**บรรทัด 12–14**

```ts
  async findById(id: string) {
    // TODO
  }
```

ฟังก์ชัน findById รับ รหัส (ทำงานแบบรอผล)
- บรรทัด 13: ยังไม่ได้ทำ (TODO)
- บรรทัด 14: ปิดฟังก์ชัน

**บรรทัด 16**

```ts
  /** ค้นบัญชีจาก username (ไม่สนตัวพิมพ์เล็ก/ใหญ่) */
```

คอมเมนต์: ค้นบัญชีจาก username (ไม่สนตัวพิมพ์เล็ก/ใหญ่)

**บรรทัด 17–19**

```ts
  async findByUsername(username: string) {
    // TODO
  }
```

ฟังก์ชัน findByUsername รับ ชื่อผู้ใช้ (ทำงานแบบรอผล)
- บรรทัด 18: ยังไม่ได้ทำ (TODO)
- บรรทัด 19: ปิดฟังก์ชัน

**บรรทัด 21**

```ts
  /** เพิ่มบัญชี (ตรวจ username ซ้ำ / รูปแบบ / รหัสผ่าน >= 6 ตัว) */
```

คอมเมนต์: เพิ่มบัญชี (ตรวจ username ซ้ำ / รูปแบบ / รหัสผ่าน >= 6 ตัว)

**บรรทัด 22–24**

```ts
  async create(dto: unknown) {
    // TODO
  }
```

ฟังก์ชัน create รับ ข้อมูลที่ส่งมา (ทำงานแบบรอผล)
- บรรทัด 23: ยังไม่ได้ทำ (TODO)
- บรรทัด 24: ปิดฟังก์ชัน

**บรรทัด 26**

```ts
  /** แก้ไขบัญชี */
```

คอมเมนต์: แก้ไขบัญชี

**บรรทัด 27–29**

```ts
  async update(id: string, dto: unknown) {
    // TODO
  }
```

ฟังก์ชัน update รับ รหัส, ข้อมูลที่ส่งมา (ทำงานแบบรอผล)
- บรรทัด 28: ยังไม่ได้ทำ (TODO)
- บรรทัด 29: ปิดฟังก์ชัน

**บรรทัด 31**

```ts
  /** ลบบัญชี (ห้ามลบตัวเอง) */
```

คอมเมนต์: ลบบัญชี (ห้ามลบตัวเอง)

**บรรทัด 32–34**

```ts
  async remove(id: string, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน remove รับ รหัส, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 33: ยังไม่ได้ทำ (TODO)
- บรรทัด 34: ปิดฟังก์ชัน

**บรรทัด 36**

```ts
  /** ระงับ / เปิดใช้งานบัญชี (ห้ามระงับตัวเอง) */
```

คอมเมนต์: ระงับ / เปิดใช้งานบัญชี (ห้ามระงับตัวเอง)

**บรรทัด 37–39**

```ts
  async setActive(id: string, active: boolean, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน setActive รับ รหัส, active, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 38: ยังไม่ได้ทำ (TODO)
- บรรทัด 39: ปิดฟังก์ชัน

**บรรทัด 41**

```ts
  /** Admin รีเซ็ตรหัสผ่าน */
```

คอมเมนต์: Admin รีเซ็ตรหัสผ่าน

**บรรทัด 42–44**

```ts
  async resetPassword(id: string, newPassword: string) {
    // TODO
  }
```

ฟังก์ชัน resetPassword รับ รหัส, รหัสผ่านใหม่ (ทำงานแบบรอผล)
- บรรทัด 43: ยังไม่ได้ทำ (TODO)
- บรรทัด 44: ปิดฟังก์ชัน

**บรรทัด 46**

```ts
  /** ผู้ใช้เปลี่ยนรหัสผ่านตัวเอง */
```

คอมเมนต์: ผู้ใช้เปลี่ยนรหัสผ่านตัวเอง

**บรรทัด 47–49**

```ts
  async changePassword(userId: string, oldPassword: string, newPassword: string) {
    // TODO
  }
```

ฟังก์ชัน changePassword รับ รหัสผู้ใช้, รหัสผ่านเดิม, รหัสผ่านใหม่ (ทำงานแบบรอผล)
- บรรทัด 48: ยังไม่ได้ทำ (TODO)
- บรรทัด 49: ปิดฟังก์ชัน

**บรรทัด 51**

```ts
  /** แก้ไขโปรไฟล์ตัวเอง (Edit profile) */
```

คอมเมนต์: แก้ไขโปรไฟล์ตัวเอง (Edit profile)

**บรรทัด 52–54**

```ts
  async updateProfile(userId: string, dto: unknown) {
    // TODO
  }
```

ฟังก์ชัน updateProfile รับ รหัสผู้ใช้, ข้อมูลที่ส่งมา (ทำงานแบบรอผล)
- บรรทัด 53: ยังไม่ได้ทำ (TODO)
- บรรทัด 54: ปิดฟังก์ชัน

**บรรทัด 56**

```ts
  /** อัปโหลดรูปโปรไฟล์ */
```

คอมเมนต์: อัปโหลดรูปโปรไฟล์

**บรรทัด 57–59**

```ts
  async updateAvatar(userId: string, file: unknown) {
    // TODO
  }
```

ฟังก์ชัน updateAvatar รับ รหัสผู้ใช้, ไฟล์ (ทำงานแบบรอผล)
- บรรทัด 58: ยังไม่ได้ทำ (TODO)
- บรรทัด 59: ปิดฟังก์ชัน

**บรรทัด 61**

```ts
  /** กันไม่ให้ Super Admin ที่ใช้งานอยู่เหลือ 0 คน */
```

คอมเมนต์: กันไม่ให้ Super Admin ที่ใช้งานอยู่เหลือ 0 คน

**บรรทัด 62–64**

```ts
  assertSuperAdminRemains(targetId: string, patch: unknown) {
    // TODO
  }
```

ฟังก์ชัน assertSuperAdminRemains รับ บัญชีเป้าหมาย, ข้อมูลที่แก้
- บรรทัด 63: ยังไม่ได้ทำ (TODO)
- บรรทัด 64: ปิดฟังก์ชัน

**บรรทัด 66**

```ts
  /** ตรวจสิทธิ์จัดการบัญชี (Admin จัดการ Admin/Super Admin ไม่ได้) */
```

คอมเมนต์: ตรวจสิทธิ์จัดการบัญชี (Admin จัดการ Admin/Super Admin ไม่ได้)

**บรรทัด 67–69**

```ts
  assertCanManage(actorId: string, targetRole: string) {
    // TODO
  }
```

ฟังก์ชัน assertCanManage รับ ผู้ที่ทำรายการ, บทบาทของบัญชีเป้าหมาย
- บรรทัด 68: ยังไม่ได้ทำ (TODO)
- บรรทัด 69: ปิดฟังก์ชัน

**บรรทัด 70**

```ts
}
```

ปิด class / รูปร่างข้อมูล
