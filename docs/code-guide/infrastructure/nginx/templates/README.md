# `infrastructure/nginx/templates/`

[หน้ารวม](../../../README.md) · [โฟลเดอร์แม่](../README.md)

ค่าตั้งเว็บที่มีตัวแปร (ชื่อเว็บ DOMAIN) — Nginx แทนค่าตอนเริ่ม container

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`bms.conf.template`](bms.conf.template.md) | ค่าตั้งเว็บ: รับพอร์ต 80 ตามชื่อ DOMAIN, security headers, ส่งหน้าเว็บ (SPA), ส่งต่อ /api ไปที่ API พร้อมจำกัดความถี่ และขนาดอัปโหลดสูงสุด 25 MB |
