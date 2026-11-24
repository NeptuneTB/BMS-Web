# `backend/src/modules/auth/dto/login.dto.ts`

> [หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/auth/dto/`](README.md) · ไฟล์จริง: [`backend/src/modules/auth/dto/login.dto.ts`](../../../../../../../backend/src/modules/auth/dto/login.dto.ts)

## ไฟล์นี้ทำอะไร

แบบฟอร์มข้อมูล (DTO) ของ "การเข้าสู่ระบบ" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/auth/auth.controller.ts`](../auth.controller.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** ข้อมูลเข้าสู่ระบบ */
```

คอมเมนต์: ข้อมูลเข้าสู่ระบบ

**บรรทัด 2**

```ts
export class LoginDto {
```

เริ่มประกาศ class LoginDto (แบบฟอร์มข้อมูล) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 3**

```ts
  username: string;
```

username — ชื่อที่ใช้ล็อกอิน (ข้อความ)

**บรรทัด 4**

```ts
  password: string;
```

password — รหัสผ่าน (ข้อความ)

**บรรทัด 5**

```ts
}
```

ปิด class / รูปร่างข้อมูล
