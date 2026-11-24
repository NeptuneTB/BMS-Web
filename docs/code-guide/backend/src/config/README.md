# `backend/src/config/`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์แม่](../README.md)

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`app.config.ts`](app.config.ts.md) | อ่านค่าตั้งทั่วไปของ API จาก .env มาเก็บในตัวแปร appConfig (ถ้าไม่ได้ตั้ง ใช้ค่าเริ่มต้นหลัง ??) |
| [`index.ts`](index.ts.md) | รวมค่าตั้งทุกหมวดไว้ที่เดียว ให้ไฟล์อื่น import จากที่นี่ได้ |
| [`redis.config.ts`](redis.config.ts.md) | ค่าตั้งการเชื่อม Redis (ที่พักคิวงานของ Worker) |
| [`storage.config.ts`](storage.config.ts.md) | ค่าตั้งที่เก็บไฟล์แนบ |
