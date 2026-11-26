# `infrastructure/monitoring/`

[หน้ารวม](../../README.md) · [โฟลเดอร์แม่](../README.md)

ตรวจระบบเป็นระยะแล้วส่งสถานะไป Uptime Kuma (ทางเลือก — เปิดด้วย MONITORING=true)

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`_push.sh`](_push.sh.md) | ตัวช่วยส่งสถานะ up / down ไป Push monitor ของ Uptime Kuma (ไม่ได้ตั้ง URL = ไม่ส่ง) |
| [`check.sh`](check.sh.md) | ตรวจระบบ (cron ทุก 5 นาที): health ของ API, container ทุกตัว, งานเบื้องหลังค้าง, พื้นที่ดิสก์ แล้วส่งผลไป Uptime Kuma |
