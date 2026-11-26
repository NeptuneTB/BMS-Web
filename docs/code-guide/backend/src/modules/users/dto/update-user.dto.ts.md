# `backend/src/modules/users/dto/update-user.dto.ts`

[หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/users/dto/`](README.md) · ไฟล์จริง: [`backend/src/modules/users/dto/update-user.dto.ts`](../../../../../../../backend/src/modules/users/dto/update-user.dto.ts) · 40 บรรทัด

## ไฟล์นี้ทำอะไร

แบบฟอร์มแก้บัญชี (Admin) และแก้โปรไฟล์ตัวเอง (ห้ามเปลี่ยน username / บทบาทเอง)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/enums/role.enum.ts`](../../../common/enums/role.enum.ts.md) — `Role`
- [`packages/shared/src/index.ts`](../../../../../packages/shared/src/index.ts.md) — `USERNAME_HINT`, `USERNAME_RE`

**ใช้ไลบรารีภายนอก:** `class-transformer`, `class-validator`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/users/profile.controller.ts`](../profile.controller.ts.md)
- [`backend/src/modules/users/users.controller.ts`](../users.controller.ts.md)
- [`backend/src/modules/users/users.service.ts`](../users.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `trim`

ฟังก์ชัน · [บรรทัด 13](../../../../../../../backend/src/modules/users/dto/update-user.dto.ts#L13)

```ts
const trim = ({ value }: { value: unknown }) =>
```

### `UpdateUserDto`

Class · export · [บรรทัด 17](../../../../../../../backend/src/modules/users/dto/update-user.dto.ts#L17)

```ts
export class UpdateUserDto
```

แก้ไขบัญชี (Admin) — ส่งเฉพาะช่องที่เปลี่ยน

### `UpdateProfileDto`

Class · export · [บรรทัด 34](../../../../../../../backend/src/modules/users/dto/update-user.dto.ts#L34)

```ts
export class UpdateProfileDto
```

แก้ไขโปรไฟล์ตัวเอง (Edit profile) — ห้ามเปลี่ยน username / บทบาท / สถานะเอง
