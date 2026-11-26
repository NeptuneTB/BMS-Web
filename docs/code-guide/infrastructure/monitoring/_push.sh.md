# `infrastructure/monitoring/_push.sh`

[หน้ารวม](../../README.md) · [โฟลเดอร์ `infrastructure/monitoring/`](README.md) · ไฟล์จริง: [`infrastructure/monitoring/_push.sh`](../../../../infrastructure/monitoring/_push.sh) · 8 บรรทัด

## ไฟล์นี้ทำอะไร

ตัวช่วยส่งสถานะ up / down ไป Push monitor ของ Uptime Kuma (ไม่ได้ตั้ง URL = ไม่ส่ง)

## ส่วนประกอบในไฟล์

| ส่วน | บรรทัด | คำอธิบาย |
|---|---|---|
| ฟังก์ชัน: `push_status` | [2](../../../../infrastructure/monitoring/_push.sh#L2) | ส่งสถานะไป Push monitor ของ Uptime Kuma: push_status <URL> <up\|down> <ข้อความ> — URL ว่าง = ไม่ส่ง (ไม่ทำให้สคริปต์ที่เรียกล้ม) |
