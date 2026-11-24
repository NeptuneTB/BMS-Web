# `infrastructure/docker/`

> [หน้ารวม](../../README.md) · [โฟลเดอร์แม่](../README.md)

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`.env.example`](.env.example.md) | ตัวอย่างค่าตั้งของ Docker Compose |
| [`api.Dockerfile`](api.Dockerfile.md) | สูตรสร้างกล่อง (container) สำหรับรัน API บนเครื่องจริง |
| [`docker-compose.yml`](docker-compose.yml.md) | สั่งเปิดโปรแกรมพื้นฐานที่ต้องใช้ตอนพัฒนาด้วยคำสั่งเดียว: ฐานข้อมูล PostgreSQL และ Redis (ทำงานในกล่อง container ของ Docker) เปิดด้วย ./infrastructure/scripts/dev-up.sh |
| [`web.Dockerfile`](web.Dockerfile.md) | สูตรสร้างกล่อง (container) สำหรับเสิร์ฟหน้าเว็บบนเครื่องจริง |
| [`worker.Dockerfile`](worker.Dockerfile.md) | สูตรสร้างกล่อง (container) สำหรับรัน Worker บนเครื่องจริง |
