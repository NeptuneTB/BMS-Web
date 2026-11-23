# `backend/src/worker.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/worker.ts`](../../../../../backend/src/worker.ts) · [กลับหน้ารวม](../../README.md)

## ภาพรวม

จุดเริ่มต้นของ Worker (โปรแกรมทำงานเบื้องหลัง แยกจาก API) — สั่ง npm run dev:worker
Worker ไม่รับคำขอจากหน้าเว็บ แต่ทำงานตามเวลาและตามคิว เช่น สร้างรอบตรวจล่วงหน้า สร้างแจ้งเตือน

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (11 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 12**

```ts
import { NestFactory } from '@nestjs/core';
```

ดึงตัวสร้างแอป NestJS

**บรรทัด 13**

```ts
import { WorkerModule } from './worker/worker.module.ts';
```

ดึงทะเบียนของ Worker

**บรรทัด 15**

```ts
/** Entry point ของ Background Worker (รันแยก process จาก API) */
```

คอมเมนต์

**บรรทัด 16**

```ts
async function bootstrap() {
```

ฟังก์ชัน bootstrap

**บรรทัด 17**

```ts
  const app = await NestFactory.createApplicationContext(WorkerModule);
```

สร้างแอปแบบ "ไม่มีเว็บเซิร์ฟเวอร์" (มีแค่ส่วนประกอบภายใน ไม่เปิดพอร์ต)

**บรรทัด 18**

```ts
  app.enableShutdownHooks();
```

เมื่อถูกสั่งปิด ปิดการเชื่อมต่ออย่างเรียบร้อย

**บรรทัด 19**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 20**

```ts
await bootstrap();
```

เริ่มทำงาน
