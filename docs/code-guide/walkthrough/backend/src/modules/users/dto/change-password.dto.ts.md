# `backend/src/modules/users/dto/change-password.dto.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/users/dto/change-password.dto.ts`](../../../../../../../../backend/src/modules/users/dto/change-password.dto.ts) · [กลับหน้ารวม](../../../../../README.md)

## ภาพรวม

แบบฟอร์มข้อมูล (DTO) ของ "บัญชีผู้ใช้" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (11 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 12**

```ts
/** เปลี่ยนรหัสผ่านของตัวเอง (My User) */
```

คอมเมนต์: เปลี่ยนรหัสผ่านของตัวเอง (My User)

**บรรทัด 13**

```ts
export class ChangePasswordDto {
```

เริ่มประกาศ class ChangePasswordDto (แบบฟอร์มข้อมูล) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 14**

```ts
  oldPassword: string;
```

oldPassword — รหัสผ่านเดิม (ข้อความ)

**บรรทัด 15**

```ts
  newPassword: string;
```

newPassword — รหัสผ่านใหม่ (ข้อความ)

**บรรทัด 16**

```ts
}
```

ปิด class / รูปร่างข้อมูล

**บรรทัด 18**

```ts
/** Admin รีเซ็ตรหัสผ่านให้บัญชีอื่น */
```

คอมเมนต์: Admin รีเซ็ตรหัสผ่านให้บัญชีอื่น

**บรรทัด 19**

```ts
export class ResetPasswordDto {
```

เริ่มประกาศ class ResetPasswordDto (แบบฟอร์มข้อมูล) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 20**

```ts
  newPassword: string;
```

newPassword — รหัสผ่านใหม่ (ข้อความ)

**บรรทัด 21**

```ts
}
```

ปิด class / รูปร่างข้อมูล
