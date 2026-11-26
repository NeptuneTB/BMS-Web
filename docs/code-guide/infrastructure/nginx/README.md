# `infrastructure/nginx/`

[หน้ารวม](../../README.md) · [โฟลเดอร์แม่](../README.md)

ค่าตั้ง Nginx: ส่งหน้าเว็บ, ส่งต่อ /api ไปที่ API, จำกัดความถี่, security headers

## โฟลเดอร์ย่อย

| โฟลเดอร์ | จำนวนไฟล์ | มีอะไร |
|---|---|---|
| [`conf.d/`](conf.d/README.md) | 1 | ค่าตั้งส่วนที่ include ซ้ำได้ (header ที่ส่งต่อไป API) |
| [`templates/`](templates/README.md) | 1 | ค่าตั้งเว็บที่มีตัวแปร (ชื่อเว็บ DOMAIN) — Nginx แทนค่าตอนเริ่ม container |

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`nginx.conf`](nginx.conf.md) | ค่าตั้งหลักของ Nginx: กำหนดเขตจำกัดความถี่ (ล็อกอิน 5 ครั้ง/นาที, API 20 ครั้ง/วินาที ต่อ IP) และ include ค่าตั้งเว็บ |
