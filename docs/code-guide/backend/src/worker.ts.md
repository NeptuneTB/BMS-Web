# `backend/src/worker.ts`

> [หน้ารวม](../../README.md) · [โฟลเดอร์ `backend/src/`](README.md) · ไฟล์จริง: [`backend/src/worker.ts`](../../../../backend/src/worker.ts)

## ไฟล์นี้ทำอะไร

จุดเริ่มต้นของ Worker (โปรแกรมทำงานเบื้องหลัง แยกจาก API) — สั่ง npm run dev:worker
Worker ไม่รับคำขอจากหน้าเว็บ แต่ทำงานตามเวลาและตามคิว เช่น สร้างรอบตรวจล่วงหน้า สร้างแจ้งเตือน

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/worker/worker.module.ts`](worker/worker.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { NestFactory } from '@nestjs/core';
```

ดึงตัวสร้างแอป NestJS

**บรรทัด 2**

```ts
import { WorkerModule } from './worker/worker.module.ts';
```

ดึงทะเบียนของ Worker

**บรรทัด 4**

```ts
/** Entry point ของ Background Worker (รันแยก process จาก API) */
```

คอมเมนต์

**บรรทัด 5**

```ts
async function bootstrap() {
```

ฟังก์ชัน bootstrap

**บรรทัด 6**

```ts
  const app = await NestFactory.createApplicationContext(WorkerModule);
```

สร้างแอปแบบ "ไม่มีเว็บเซิร์ฟเวอร์" (มีแค่ส่วนประกอบภายใน ไม่เปิดพอร์ต)

**บรรทัด 7**

```ts
  app.enableShutdownHooks();
```

เมื่อถูกสั่งปิด ปิดการเชื่อมต่ออย่างเรียบร้อย

**บรรทัด 8**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 9**

```ts
await bootstrap();
```

เริ่มทำงาน
