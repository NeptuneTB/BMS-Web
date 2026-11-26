# `infrastructure/`

[หน้ารวม](../README.md) · [โฟลเดอร์แม่](../README.md)

ทุกอย่างที่ใช้ติดตั้งและดูแลระบบจริง: Docker, Nginx, สคริปต์จัดการ, backup, monitoring และ Windows Server

## โฟลเดอร์ย่อย

| โฟลเดอร์ | จำนวนไฟล์ | มีอะไร |
|---|---|---|
| [`database/`](database/README.md) | 5 | สคริปต์ดูแลฐานข้อมูล |
| [`docker/`](docker/README.md) | 5 | สูตรสร้าง image (api / web) และ docker-compose ที่รวมทุก container ของระบบ |
| [`monitoring/`](monitoring/README.md) | 2 | ตรวจระบบเป็นระยะแล้วส่งสถานะไป Uptime Kuma (ทางเลือก — เปิดด้วย MONITORING=true) |
| [`nginx/`](nginx/README.md) | 3 | ค่าตั้ง Nginx: ส่งหน้าเว็บ, ส่งต่อ /api ไปที่ API, จำกัดความถี่, security headers |
| [`scripts/`](scripts/README.md) | 4 | สคริปต์จัดการระบบ: bms.sh (ติดตั้ง / อัปเดต / เปิด-ปิด / backup / ตรวจระบบ), สร้าง Super Admin, เปิด-ปิดของสำหรับ dev |
| [`windows/`](windows/README.md) | 1 | สคริปต์สำหรับ Windows Server (รันระบบผ่าน WSL2) |
