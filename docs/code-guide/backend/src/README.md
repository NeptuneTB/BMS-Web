# `backend/src/`

[หน้ารวม](../../README.md) · [โฟลเดอร์แม่](../README.md)

โค้ดของ backend: จุดเริ่มต้น API (main.ts) / Worker (worker.ts), ทะเบียนโมดูล (app.module.ts) และโฟลเดอร์ย่อยตามหน้าที่

## โฟลเดอร์ย่อย

| โฟลเดอร์ | จำนวนไฟล์ | มีอะไร |
|---|---|---|
| [`common/`](common/README.md) | 26 | ของใช้ร่วมกันทุกโมดูล: ยามตรวจล็อกอิน / สิทธิ์, decorator, ตัวเลือกตายตัว (enum), ตัวจัดการ error และตัวช่วยเล็ก ๆ |
| [`config/`](config/README.md) | 5 | ค่าตั้งของระบบที่อ่านจาก .env (พอร์ต, ฐานข้อมูล, Redis, ที่เก็บไฟล์, ชนิดไฟล์ที่อัปโหลดได้) และหน้าเอกสาร API (Swagger) |
| [`database/`](database/README.md) | 2 | ตัวเชื่อมต่อฐานข้อมูล PostgreSQL ผ่าน Prisma — ใช้ร่วมกันทั้ง API และ Worker |
| [`integrations/`](integrations/README.md) | 4 | การเชื่อมกับระบบภายนอก |
| [`modules/`](modules/README.md) | 82 | โมดูลธุรกิจ — หนึ่งโฟลเดอร์ต่อหนึ่งเรื่อง แต่ละโมดูลแบ่งเป็น controller (รับคำขอ) → service (กฎธุรกิจ) → repository (อ่าน/เขียนฐานข้อมูล) |
| [`worker/`](worker/README.md) | 3 | งานเบื้องหลังของ Worker: ส่ง event จาก outbox เข้าคิวและประมวลผล, ตั้งเวลางานประจำ (ยืนยันอัตโนมัติ / สแกนงานใกล้ถึงกำหนด) |

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`app.module.ts`](app.module.ts.md) | ทะเบียนโมดูลทั้งหมดของ API: รวมทุกโมดูลธุรกิจ และตั้งยาม AuthGuard + PermissionsGuard ให้ทำงานกับทุกคำขอ |
| [`main.ts`](main.ts.md) | จุดเริ่มต้นของ API: ตรวจค่าตั้ง สร้างแอป NestJS ตั้ง prefix /api/v1, security headers, CORS, ตัวตรวจข้อมูลและตัวจัดการ error กลาง, Swagger (ถ้าเปิด) แล้วเปิดรอคำขอที่พอร์ต 3000 |
| [`openapi.ts`](openapi.ts.md) | สคริปต์ส่งออกเอกสาร API เป็นไฟล์ openapi.json (npm run openapi:export -w backend) โดยไม่ต้องเปิดเซิร์ฟเวอร์ |
| [`worker.ts`](worker.ts.md) | จุดเริ่มต้นของ Worker: เปิดโปรแกรมงานเบื้องหลัง (WorkerModule) แยกจาก API — ไม่มีหน้าเว็บ / ไม่รับคำขอ HTTP |
