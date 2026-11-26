# `infrastructure/nginx/nginx.conf`

[หน้ารวม](../../README.md) · [โฟลเดอร์ `infrastructure/nginx/`](README.md) · ไฟล์จริง: [`infrastructure/nginx/nginx.conf`](../../../../infrastructure/nginx/nginx.conf) · 30 บรรทัด

## ไฟล์นี้ทำอะไร

ค่าตั้งหลักของ Nginx: กำหนดเขตจำกัดความถี่ (ล็อกอิน 5 ครั้ง/นาที, API 20 ครั้ง/วินาที ต่อ IP) และ include ค่าตั้งเว็บ

## ส่วนประกอบในไฟล์

| ส่วน | บรรทัด | คำอธิบาย |
|---|---|---|
| limit_req_zone: `limit_req_zone $binary_remote_addr zone=login:10m rate=5r/m` | [25](../../../../infrastructure/nginx/nginx.conf#L25) | rate limit: ล็อกอิน 5 ครั้ง/นาที/IP, API ทั่วไป 20 ครั้ง/วินาที/IP |
| limit_req_zone: `limit_req_zone $binary_remote_addr zone=api:10m rate=20r/s` | [26](../../../../infrastructure/nginx/nginx.conf#L26) |  |
