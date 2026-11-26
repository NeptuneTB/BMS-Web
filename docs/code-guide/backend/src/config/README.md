# `backend/src/config/`

[หน้ารวม](../../../README.md) · [โฟลเดอร์แม่](../README.md)

ค่าตั้งของระบบที่อ่านจาก .env (พอร์ต, ฐานข้อมูล, Redis, ที่เก็บไฟล์, ชนิดไฟล์ที่อัปโหลดได้) และหน้าเอกสาร API (Swagger)

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`app.config.ts`](app.config.ts.md) | ค่าตั้งหลักของ API จาก .env (พอร์ต, CORS, token, cookie, ล็อกบัญชี, ชนิด/ขนาดไฟล์, ความยาวรหัสผ่าน, Swagger) และตรวจค่าที่อันตรายก่อนเปิดระบบจริง |
| [`index.ts`](index.ts.md) | รวมค่าตั้งทุกไฟล์ไว้ที่เดียวให้ import ง่าย |
| [`redis.config.ts`](redis.config.ts.md) | ที่อยู่ Redis (host / port) สำหรับคิวงาน BullMQ |
| [`storage.config.ts`](storage.config.ts.md) | ค่าตั้งที่เก็บไฟล์แนบ: โฟลเดอร์บน NAS (FILE_STORAGE_ROOT) |
| [`swagger.ts`](swagger.ts.md) | สร้างหน้าเอกสาร API (Swagger) ที่ /api/v1/docs จาก controller และ DTO อัตโนมัติ — เปิดเฉพาะเมื่อ SWAGGER_ENABLED=true |
