# `backend/prisma.config.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/prisma.config.ts`](../../../../backend/prisma.config.ts) · [กลับหน้ารวม](../README.md)

## ภาพรวม

ค่าตั้งของ Prisma (เครื่องมือคุยกับฐานข้อมูล): schema อยู่ไหน ไฟล์ migration อยู่ไหน ใช้คำสั่งอะไรใส่ข้อมูลตั้งต้น และต่อฐานข้อมูลที่ไหน

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10**

```ts
import { defineConfig, env } from 'prisma/config';
```

ดึงตัวช่วยเขียนค่าตั้ง และตัวอ่านค่าจาก .env

**บรรทัด 12**

```ts
// Prisma 7 ไม่โหลด .env เอง: โหลดจาก .env ถ้ามี (CI/production ส่ง env มาตรง ๆ)
```

คอมเมนต์: Prisma รุ่น 7 ไม่อ่าน .env เอง

**บรรทัด 13–17**

```ts
try {
  process.loadEnvFile('.env');
} catch {
  // ไม่มีไฟล์ .env
}
```

ลองโหลดไฟล์ .env ถ้าไม่มีไฟล์ก็ข้ามไป (บนเครื่องจริงค่าจะถูกส่งมาทางอื่น)

**บรรทัด 19**

```ts
export default defineConfig({
```

เริ่มค่าตั้ง

**บรรทัด 20**

```ts
  schema: 'prisma/schema.prisma',
```

ไฟล์พิมพ์เขียวฐานข้อมูล

**บรรทัด 21–24**

```ts
  migrations: {
    path: 'prisma/migrations',
    seed: 'node --experimental-strip-types prisma/seed.ts',
  },
```

โฟลเดอร์เก็บ migration (ประวัติการเปลี่ยนโครงตาราง) และคำสั่งรันสคริปต์ใส่ข้อมูลตั้งต้น

**บรรทัด 25–27**

```ts
  datasource: {
    url: env('DATABASE_URL'),
  },
```

ที่อยู่ฐานข้อมูลอ่านจาก DATABASE_URL

**บรรทัด 28**

```ts
});
```

ปิดค่าตั้ง
