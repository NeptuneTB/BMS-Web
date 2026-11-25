# Runbook: redis-down

Redis ใช้เป็น queue ของ BullMQ เท่านั้น (งานประจำของ Worker + ส่ง event จาก outbox) — ข้อมูลธุรกิจทั้งหมดอยู่ใน PostgreSQL

## อาการ
- health: `"redis": "down"` (HTTP 503) — หน้าเว็บยังใช้งานได้ปกติ
- แจ้งเตือนใหม่ไม่ขึ้น, รอบตรวจถัดไปไม่ถูกสร้าง
- log ของ worker: `ECONNREFUSED ...:6379` / `Connection is closed`

## ตรวจสอบ
1. `$C ps redis` และ `$C logs --tail=100 redis` (`MISCONF` / `No space left` = ดิสก์เต็ม)
2. `$C exec redis redis-cli ping` → ต้องได้ `PONG`

## แก้ไข
- `$C up -d redis` แล้ว `$C restart worker`
- ดิสก์เต็ม: ทำที่ว่าง แล้วเปิดใหม่ (ไฟล์ AOF ใน volume `redisdata` ลบทิ้งได้ถ้าเสีย — ไม่มีข้อมูลที่ต้องเก็บ)

## ข้อมูลหายไหม
ไม่หาย — ระหว่าง Redis ล่ม event ถูกเก็บใน `outbox_events` สถานะ `PENDING` แล้ว Worker ส่งต่อเองเมื่อ Redis กลับมา
งานประจำ (ยืนยันอัตโนมัติทุก 5 นาที, ตรวจกำหนดทุก 15 นาที) ลงทะเบียนใหม่เองตอน Worker เริ่ม — ยืนยันอัตโนมัติยังทำงานผ่าน API ตอนมีคนเปิดหน้าเว็บ
ตรวจหลังกลับมา: [outbox-failed](outbox-failed.md)
