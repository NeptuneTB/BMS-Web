# `infrastructure/docker/`

[หน้ารวม](../../README.md) · [โฟลเดอร์แม่](../README.md)

สูตรสร้าง image (api / web) และ docker-compose ที่รวมทุก container ของระบบ

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`.env.example`](.env.example.md) | ตัวอย่างค่าตั้งของ docker compose: ฐานข้อมูล พอร์ต ชื่อเว็บ (DOMAIN) โฟลเดอร์ NAS / backup และ Monitoring — bms.sh init สร้าง .env.production ให้ |
| [`api.Dockerfile`](api.Dockerfile.md) | สูตรสร้าง image ของ API / Worker: ติดตั้งแพ็กเกจและ build ในขั้นแรก แล้วคัดเฉพาะของที่ใช้ตอนรันลง image สุดท้าย |
| [`docker-compose.yml`](docker-compose.yml.md) | รวมทุก container ของระบบ: postgres, redis, api, worker, web (Nginx) และ monitor (Uptime Kuma — เปิดเมื่อ MONITORING=true) พร้อมที่เก็บข้อมูลถาวร |
| [`web.Dockerfile`](web.Dockerfile.md) | สูตรสร้าง image ของเว็บ: build หน้าเว็บ (ต่อ backend จริง) แล้วใส่ลง Nginx พร้อมค่าตั้ง |
| [`worker.Dockerfile`](worker.Dockerfile.md) | บันทึกว่า Worker ใช้ image เดียวกับ API (แค่เปลี่ยนคำสั่งเริ่มเป็น node dist/worker.js) |
