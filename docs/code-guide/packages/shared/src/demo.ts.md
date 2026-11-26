# `packages/shared/src/demo.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `packages/shared/src/`](README.md) · ไฟล์จริง: [`packages/shared/src/demo.ts`](../../../../../packages/shared/src/demo.ts) · 117 บรรทัด

## ไฟล์นี้ทำอะไร

บัญชีทดสอบสำหรับเครื่องพัฒนาเท่านั้น (ใช้ทั้ง seed ของ backend และข้อมูลจำลองของหน้าเว็บ) — import แยกที่ @bms/shared/demo

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/prisma/seed.ts`](../../../backend/prisma/seed.ts.md)
- [`frontend/src/mocks/seed.ts`](../../../frontend/src/mocks/seed.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `DEMO_ACCOUNTS`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 5](../../../../../packages/shared/src/demo.ts#L5)

```ts
export const DEMO_ACCOUNTS = [
```

บัญชีทดสอบสำหรับเครื่องพัฒนาเท่านั้น (ใช้ทั้ง backend/prisma/seed.ts และข้อมูลจำลองของหน้าเว็บ) — แยก entry `@bms/shared/demo` ไม่ให้หลุดเข้าโค้ดที่ deploy
ใส่ลงฐานข้อมูลเมื่อรัน seed ด้วย SEED_DEMO_USERS=true — ห้ามใช้บนเครื่องจริง (รหัสผ่านเดาง่าย และเว็บเปิดสู่ Internet)
