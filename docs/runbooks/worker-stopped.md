# Runbook: worker-stopped

Worker (`node dist/worker.js`) ทำงานเบื้องหลัง:
- ยืนยันอัตโนมัติงานที่ รอการยืนยัน ครบเวลา (ทุก 5 นาที — API ก็ทำซ้ำตอนอ่านข้อมูล)
- สร้างแจ้งเตือนใกล้ถึงกำหนด / เลยกำหนด (ทุก 15 นาที)
- ส่ง event จาก outbox (ทุก 2 วินาที): แจ้งเตือนจากการส่งงาน / คำขอเลื่อน-ข้ามรอบ / Work Order และสร้างรอบตรวจถัดไป

## อาการ
- กระดิ่งไม่มีแจ้งเตือนใหม่ (เช่น ช่างส่งงานแล้ว Admin ไม่เห็นแจ้งเตือน)
- ปิดงานที่ตั้งรอบไว้แล้ว ไม่มี Request ของรอบถัดไป
- `outbox_events` มีแถว `PENDING` เพิ่มขึ้นเรื่อย ๆ

## ตรวจสอบ
1. `$C ps worker` — ต้อง `running`
2. `$C logs --tail=200 worker` — ตอนเริ่มต้องมี `Worker พร้อมทำงาน`; มี `งาน ... ล้มเหลว` / `event ... ล้มเหลว` = มีงานพัง
3. outbox ค้าง:
   ```bash
   $DB -c "select status, count(*), min(created_at) from outbox_events group by status"
   ```
   `PENDING` เก่ากว่า 1 นาที = Worker ไม่ได้ส่ง
4. Redis: `$C exec redis redis-cli ping` (Worker ใช้ Redis — ถ้าล่มดู [redis-down](redis-down.md))

## แก้ไข
- `$C up -d worker` (หยุด) หรือ `$C restart worker` (ค้าง)
- ล้มตอนเริ่ม: ดู log — ค่าตั้ง / ฐานข้อมูล / Redis เหมือน [api-down](api-down.md)

## หลังกลับมา
Worker ส่ง event ที่ค้างทั้งหมดต่อเอง — ไม่เกิดแจ้งเตือนซ้ำ / รอบซ้ำ (กันด้วย `dedupe_key` และ unique `series_id + series_seq`)
แจ้งเตือนใกล้ถึง / เลยกำหนดสร้างให้ทันทีตอน Worker เริ่ม
