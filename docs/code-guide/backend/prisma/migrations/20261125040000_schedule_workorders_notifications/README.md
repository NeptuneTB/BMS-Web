# `backend/prisma/migrations/20261125040000_schedule_workorders_notifications/`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์แม่](../README.md)

migration ที่สอง: รอบตรวจ คำขอเลื่อน/ข้ามรอบ Work Order แจ้งเตือน กฎแจ้งเตือน outbox และสิทธิ์ตามบทบาท

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`migration.sql`](migration.sql.md) | คำสั่ง SQL ชุดที่สอง: คอลัมน์รอบตรวจ, ตาราง schedule_changes, work_orders (+ ประวัติ), notifications, notification_rules (พร้อมค่าตั้งต้น), outbox_events, role_permissions (พร้อมสิทธิ์ตั้งต้น) |
