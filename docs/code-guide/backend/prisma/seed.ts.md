# `backend/prisma/seed.ts`

[หน้ารวม](../../README.md) · [โฟลเดอร์ `backend/prisma/`](README.md) · ไฟล์จริง: [`backend/prisma/seed.ts`](../../../../backend/prisma/seed.ts) · 92 บรรทัด

## ไฟล์นี้ทำอะไร

ใส่ข้อมูลตั้งต้น (รันซ้ำได้): อุปกรณ์ 17 ตัว (ไม่ทับค่าที่แก้แล้ว), Super Admin คนแรกจาก SEED_ADMIN_* และบัญชีทดสอบเมื่อ SEED_DEMO_USERS=true

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- `../src/generated/prisma/client.ts` — Prisma Client ที่สร้างอัตโนมัติจาก [`backend/prisma/schema.prisma`](schema.prisma.md) — `PrismaClient`
- [`packages/shared/src/index.ts`](../../packages/shared/src/index.ts.md) — `DEVICES`
- [`packages/shared/src/demo.ts`](../../packages/shared/src/demo.ts.md) — `DEMO_ACCOUNTS`

**ใช้ไลบรารีภายนอก:** `bcrypt`, `@prisma/adapter-pg`

**ไฟล์ที่เรียกใช้ไฟล์นี้:** ไม่มีไฟล์ไหน import โดยตรง (เป็นจุดเริ่มต้น, ไฟล์ทดสอบ หรือถูกเรียกจากเครื่องมือ)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `seedEquipment`

ฟังก์ชัน · [บรรทัด 17](../../../../backend/prisma/seed.ts#L17)

```ts
async function seedEquipment()
```

### `seedUsers`

ฟังก์ชัน · [บรรทัด 47](../../../../backend/prisma/seed.ts#L47)

```ts
async function seedUsers()
```
