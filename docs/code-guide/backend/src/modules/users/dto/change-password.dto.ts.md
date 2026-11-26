# `backend/src/modules/users/dto/change-password.dto.ts`

[หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/users/dto/`](README.md) · ไฟล์จริง: [`backend/src/modules/users/dto/change-password.dto.ts`](../../../../../../../backend/src/modules/users/dto/change-password.dto.ts) · 17 บรรทัด

## ไฟล์นี้ทำอะไร

แบบฟอร์มเปลี่ยนรหัสผ่านของตัวเอง และรีเซ็ตรหัสผ่านให้บัญชีอื่น (Admin)

## เชื่อมกับไฟล์อื่น

**ใช้ไลบรารีภายนอก:** `class-validator`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/users/profile.controller.ts`](../profile.controller.ts.md)
- [`backend/src/modules/users/users.controller.ts`](../users.controller.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `ChangePasswordDto`

Class · export · [บรรทัด 4](../../../../../../../backend/src/modules/users/dto/change-password.dto.ts#L4)

```ts
export class ChangePasswordDto
```

เปลี่ยนรหัสผ่านของตัวเอง (My Account)

### `ResetPasswordDto`

Class · export · [บรรทัด 12](../../../../../../../backend/src/modules/users/dto/change-password.dto.ts#L12)

```ts
export class ResetPasswordDto
```

Admin รีเซ็ตรหัสผ่านให้บัญชีอื่น
