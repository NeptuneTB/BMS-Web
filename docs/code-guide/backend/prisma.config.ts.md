# `backend/prisma.config.ts`

> [หน้ารวม](../README.md) · [โฟลเดอร์ `backend/`](README.md) · ไฟล์จริง: [`backend/prisma.config.ts`](../../../backend/prisma.config.ts)

## ไฟล์นี้ทำอะไร

ค่าตั้งของ Prisma (เครื่องมือคุยกับฐานข้อมูล): schema อยู่ไหน ไฟล์ migration อยู่ไหน ใช้คำสั่งอะไรใส่ข้อมูลตั้งต้น และต่อฐานข้อมูลที่ไหน

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { defineConfig, env } from 'prisma/config';
```

ดึงตัวช่วยเขียนค่าตั้ง และตัวอ่านค่าจาก .env

**บรรทัด 3**

```ts
// Prisma 7 ไม่โหลด .env เอง: โหลดจาก .env ถ้ามี (CI/production ส่ง env มาตรง ๆ)
```

คอมเมนต์: Prisma รุ่น 7 ไม่อ่าน .env เอง

**บรรทัด 4–8**

```ts
try {
  process.loadEnvFile('.env');
} catch {
  // ไม่มีไฟล์ .env
}
```

ลองโหลดไฟล์ .env ถ้าไม่มีไฟล์ก็ข้ามไป (บนเครื่องจริงค่าจะถูกส่งมาทางอื่น)

**บรรทัด 10**

```ts
export default defineConfig({
```

เริ่มค่าตั้ง

**บรรทัด 11**

```ts
  schema: 'prisma/schema.prisma',
```

ไฟล์พิมพ์เขียวฐานข้อมูล

**บรรทัด 12–15**

```ts
  migrations: {
    path: 'prisma/migrations',
    seed: 'node --experimental-strip-types prisma/seed.ts',
  },
```

โฟลเดอร์เก็บ migration (ประวัติการเปลี่ยนโครงตาราง) และคำสั่งรันสคริปต์ใส่ข้อมูลตั้งต้น

**บรรทัด 16–18**

```ts
  datasource: {
    url: env('DATABASE_URL'),
  },
```

ที่อยู่ฐานข้อมูลอ่านจาก DATABASE_URL

**บรรทัด 19**

```ts
});
```

ปิดค่าตั้ง
