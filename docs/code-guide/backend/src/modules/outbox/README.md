# `backend/src/modules/outbox/`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์แม่](../README.md)

Outbox: บันทึก event พร้อมกับข้อมูลธุรกิจใน transaction เดียว แล้ว Worker นำไปทำต่อ (แจ้งเตือน / สร้างรอบถัดไป) — ไม่มีงานตกหล่นแม้ Redis ล่มชั่วคราว

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`outbox.events.ts`](outbox.events.ts.md) | รายชื่อ event ทั้งหมดใน outbox และข้อมูลที่แนบไปกับแต่ละ event |
| [`outbox.module.ts`](outbox.module.ts.md) | ทะเบียนโมดูล Outbox (ใช้ได้ทุกโมดูล ทั้ง API และ Worker) |
| [`outbox.service.ts`](outbox.service.ts.md) | เขียน event ลงตาราง outbox_events ใน transaction เดียวกับข้อมูลธุรกิจ, ให้ Worker จองแถวไปส่ง (FOR UPDATE SKIP LOCKED) และบันทึกผลส่ง / ส่งไม่สำเร็จ |
