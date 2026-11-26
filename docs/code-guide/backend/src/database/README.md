# `backend/src/database/`

[หน้ารวม](../../../README.md) · [โฟลเดอร์แม่](../README.md)

ตัวเชื่อมต่อฐานข้อมูล PostgreSQL ผ่าน Prisma — ใช้ร่วมกันทั้ง API และ Worker

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`database.module.ts`](database.module.ts.md) | โมดูลฐานข้อมูล: ทำให้ PrismaService ใช้ได้ทุกโมดูล |
| [`prisma.service.ts`](prisma.service.ts.md) | ตัวเชื่อมต่อ PostgreSQL (Prisma Client) — เปิดการเชื่อมต่อตอนเริ่ม และปิดตอนระบบหยุด |
