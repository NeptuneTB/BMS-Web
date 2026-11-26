# `infrastructure/nginx/conf.d/`

[หน้ารวม](../../../README.md) · [โฟลเดอร์แม่](../README.md)

ค่าตั้งส่วนที่ include ซ้ำได้ (header ที่ส่งต่อไป API)

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`proxy-headers.inc`](proxy-headers.inc.md) | header ที่ Nginx ส่งต่อให้ API (IP จริงของผู้ใช้ ฯลฯ) และซ่อน security header ที่ API ส่งซ้ำ |
