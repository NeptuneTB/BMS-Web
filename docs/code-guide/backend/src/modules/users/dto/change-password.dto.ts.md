# `backend/src/modules/users/dto/change-password.dto.ts`

> [หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/users/dto/`](README.md) · ไฟล์จริง: [`backend/src/modules/users/dto/change-password.dto.ts`](../../../../../../../backend/src/modules/users/dto/change-password.dto.ts)

## ไฟล์นี้ทำอะไร

แบบฟอร์มข้อมูล (DTO) ของ "บัญชีผู้ใช้" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/users/profile.controller.ts`](../profile.controller.ts.md)
- [`backend/src/modules/users/users.controller.ts`](../users.controller.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** เปลี่ยนรหัสผ่านของตัวเอง (My User) */
```

คอมเมนต์: เปลี่ยนรหัสผ่านของตัวเอง (My User)

**บรรทัด 2**

```ts
export class ChangePasswordDto {
```

เริ่มประกาศ class ChangePasswordDto (แบบฟอร์มข้อมูล) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 3**

```ts
  oldPassword: string;
```

oldPassword — รหัสผ่านเดิม (ข้อความ)

**บรรทัด 4**

```ts
  newPassword: string;
```

newPassword — รหัสผ่านใหม่ (ข้อความ)

**บรรทัด 5**

```ts
}
```

ปิด class / รูปร่างข้อมูล

**บรรทัด 7**

```ts
/** Admin รีเซ็ตรหัสผ่านให้บัญชีอื่น */
```

คอมเมนต์: Admin รีเซ็ตรหัสผ่านให้บัญชีอื่น

**บรรทัด 8**

```ts
export class ResetPasswordDto {
```

เริ่มประกาศ class ResetPasswordDto (แบบฟอร์มข้อมูล) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 9**

```ts
  newPassword: string;
```

newPassword — รหัสผ่านใหม่ (ข้อความ)

**บรรทัด 10**

```ts
}
```

ปิด class / รูปร่างข้อมูล
