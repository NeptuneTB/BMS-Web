# `infrastructure/nginx/templates/bms.conf.template`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `infrastructure/nginx/templates/`](README.md) · ไฟล์จริง: [`infrastructure/nginx/templates/bms.conf.template`](../../../../../infrastructure/nginx/templates/bms.conf.template) · 42 บรรทัด

## ไฟล์นี้ทำอะไร

ค่าตั้งเว็บ: รับพอร์ต 80 ตามชื่อ DOMAIN, security headers, ส่งหน้าเว็บ (SPA), ส่งต่อ /api ไปที่ API พร้อมจำกัดความถี่ และขนาดอัปโหลดสูงสุด 25 MB

## ส่วนประกอบในไฟล์

| ส่วน | บรรทัด | คำอธิบาย |
|---|---|---|
| server: `server` | [6](../../../../../infrastructure/nginx/templates/bms.conf.template#L6) |  |
| location: `location /` | [22](../../../../../infrastructure/nginx/templates/bms.conf.template#L22) | หน้าเว็บ (SPA): ทุก path ที่ไม่ใช่ไฟล์ -> index.html |
| location: `location /assets/` | [25](../../../../../infrastructure/nginx/templates/bms.conf.template#L25) |  |
| location: `location = /api/v1/auth/login` | [31](../../../../../infrastructure/nginx/templates/bms.conf.template#L31) | ล็อกอิน: จำกัดความถี่เข้มกว่าปกติ |
| location: `location /api/` | [37](../../../../../infrastructure/nginx/templates/bms.conf.template#L37) |  |
