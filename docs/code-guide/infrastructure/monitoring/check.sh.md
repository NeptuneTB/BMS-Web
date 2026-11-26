# `infrastructure/monitoring/check.sh`

[หน้ารวม](../../README.md) · [โฟลเดอร์ `infrastructure/monitoring/`](README.md) · ไฟล์จริง: [`infrastructure/monitoring/check.sh`](../../../../infrastructure/monitoring/check.sh) · 73 บรรทัด

## ไฟล์นี้ทำอะไร

ตรวจระบบ (cron ทุก 5 นาที): health ของ API, container ทุกตัว, งานเบื้องหลังค้าง, พื้นที่ดิสก์ แล้วส่งผลไป Uptime Kuma

## ส่วนประกอบในไฟล์

| ส่วน | บรรทัด | คำอธิบาย |
|---|---|---|
| ฟังก์ชัน: `compose` | [16](../../../../infrastructure/monitoring/check.sh#L16) |  |
| ฟังก์ชัน: `problem` | [19](../../../../infrastructure/monitoring/check.sh#L19) | บันทึกปัญหาที่เจอ |
| ฟังก์ชัน: `check_health` | [22](../../../../infrastructure/monitoring/check.sh#L22) | health ของ API (ฐานข้อมูล / Redis / ที่เก็บไฟล์) ผ่าน Nginx |
| ฟังก์ชัน: `check_containers` | [29](../../../../infrastructure/monitoring/check.sh#L29) | ทุก container ต้องทำงาน |
| ฟังก์ชัน: `check_outbox` | [39](../../../../infrastructure/monitoring/check.sh#L39) | งานเบื้องหลังค้าง: outbox รอส่งนานกว่า 10 นาที (worker หยุด / Redis ล่ม) หรือทำไม่สำเร็จ |
| ฟังก์ชัน: `check_disk` | [50](../../../../infrastructure/monitoring/check.sh#L50) | พื้นที่ดิสก์: ไฟล์แนบ / backup / ข้อมูล Docker |
