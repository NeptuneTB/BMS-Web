# `backend/src/modules/health/`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์แม่](../README.md)

ตรวจสุขภาพระบบ (API / ฐานข้อมูล / Redis / ที่เก็บไฟล์) ที่ /api/v1/health — ใช้กับ Monitoring

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`health.controller.ts`](health.controller.ts.md) | API GET /health (ไม่ต้องล็อกอิน): ตอบสถานะ API / ฐานข้อมูล / Redis / ที่เก็บไฟล์ — ใช้กับ Monitoring และ bms.sh status |
| [`health.module.ts`](health.module.ts.md) | ทะเบียนโมดูล health check |
| [`health.service.ts`](health.service.ts.md) | ตรวจทีละส่วนพร้อมกันว่าใช้งานได้: query ฐานข้อมูล (SELECT 1), ping Redis, ตรวจว่าเข้าถึงโฟลเดอร์ NAS ได้ |
