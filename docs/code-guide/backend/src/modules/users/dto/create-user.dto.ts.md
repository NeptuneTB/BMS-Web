# `backend/src/modules/users/dto/create-user.dto.ts`

[หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/users/dto/`](README.md) · ไฟล์จริง: [`backend/src/modules/users/dto/create-user.dto.ts`](../../../../../../../backend/src/modules/users/dto/create-user.dto.ts) · 34 บรรทัด

## ไฟล์นี้ทำอะไร

แบบฟอร์มเพิ่มบัญชี: ชื่อ รหัสพนักงาน ตำแหน่ง บริษัท username รหัสผ่าน บทบาท

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`packages/shared/src/index.ts`](../../../../../packages/shared/src/index.ts.md) — `USERNAME_HINT`, `USERNAME_RE`
- [`backend/src/common/enums/role.enum.ts`](../../../common/enums/role.enum.ts.md) — `Role`

**ใช้ไลบรารีภายนอก:** `class-transformer`, `class-validator`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/users/users.controller.ts`](../users.controller.ts.md)
- [`backend/src/modules/users/users.service.ts`](../users.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `trim`

ฟังก์ชัน · [บรรทัด 12](../../../../../../../backend/src/modules/users/dto/create-user.dto.ts#L12)

```ts
const trim = ({ value }: { value: unknown }) =>
```

### `CreateUserDto`

Class · export · [บรรทัด 16](../../../../../../../backend/src/modules/users/dto/create-user.dto.ts#L16)

```ts
export class CreateUserDto
```

เพิ่มบัญชีใหม่ (ความยาวรหัสผ่านตรวจใน service ตาม PASSWORD_MIN_LENGTH)
