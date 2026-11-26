# `backend/prisma/migrations/`

[หน้ารวม](../../../README.md) · [โฟลเดอร์แม่](../README.md)

ประวัติการเปลี่ยนโครงสร้างฐานข้อมูล — แต่ละโฟลเดอร์คือคำสั่ง SQL หนึ่งชุด รันตามลำดับด้วย npm run prisma:deploy

## โฟลเดอร์ย่อย

| โฟลเดอร์ | จำนวนไฟล์ | มีอะไร |
|---|---|---|
| [`20261125015656_init/`](20261125015656_init/README.md) | 1 | migration แรก: ตารางผู้ใช้ อุปกรณ์ Request ไฟล์แนบ และ audit log |
| [`20261125040000_schedule_workorders_notifications/`](20261125040000_schedule_workorders_notifications/README.md) | 1 | migration ที่สอง: รอบตรวจ คำขอเลื่อน/ข้ามรอบ Work Order แจ้งเตือน กฎแจ้งเตือน outbox และสิทธิ์ตามบทบาท |

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`migration_lock.toml`](migration_lock.toml.md) | บอก Prisma ว่า migration ชุดนี้เขียนสำหรับ PostgreSQL (สร้างอัตโนมัติ ห้ามแก้) |
