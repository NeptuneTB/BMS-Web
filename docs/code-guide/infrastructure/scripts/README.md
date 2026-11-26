# `infrastructure/scripts/`

[หน้ารวม](../../README.md) · [โฟลเดอร์แม่](../README.md)

สคริปต์จัดการระบบ: bms.sh (ติดตั้ง / อัปเดต / เปิด-ปิด / backup / ตรวจระบบ), สร้าง Super Admin, เปิด-ปิดของสำหรับ dev

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`bms.sh`](bms.sh.md) | คำสั่งจัดการระบบจริงทั้งหมด: init (สร้างค่าตั้ง), deploy / update, create-admin, start / stop / restart, status, logs, backup, check, restore, psql |
| [`create-admin.sh`](create-admin.sh.md) | สร้าง Super Admin คนแรก: ถาม username / รหัสผ่าน (อย่างน้อย 12 ตัว) แล้วรัน seed ใน container |
| [`dev-down.sh`](dev-down.sh.md) | ปิด PostgreSQL + Redis ของเครื่องพัฒนา |
| [`dev-up.sh`](dev-up.sh.md) | เปิด PostgreSQL + Redis ของเครื่องพัฒนา (docker compose) |
