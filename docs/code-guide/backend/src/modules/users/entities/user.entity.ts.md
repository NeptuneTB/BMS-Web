# `backend/src/modules/users/entities/user.entity.ts`

[หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/users/entities/`](README.md) · ไฟล์จริง: [`backend/src/modules/users/entities/user.entity.ts`](../../../../../../../backend/src/modules/users/entities/user.entity.ts) · 16 บรรทัด

## ไฟล์นี้ทำอะไร

รูปแบบข้อมูลบัญชีที่ส่งให้หน้าเว็บ (ไม่มีรหัสผ่านหรือข้อมูลภายใน)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/enums/role.enum.ts`](../../../common/enums/role.enum.ts.md) — `Role`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/users/users.repository.ts`](../users.repository.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `PublicUser`

ชนิดข้อมูล (type) · export · [บรรทัด 4](../../../../../../../backend/src/modules/users/entities/user.entity.ts#L4)

```ts
export interface PublicUser {
```

บัญชีผู้ใช้ที่ส่งให้หน้าเว็บ (ไม่มี password hash / ข้อมูลภายใน)
