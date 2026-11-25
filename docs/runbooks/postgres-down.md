# Runbook: postgres-down

ระบบใช้ PostgreSQL เครื่องเดียว (ไม่มี replica / failover อัตโนมัติ) — ถ้าเครื่องหรือดิสก์เสีย ใช้ backup รายวันกู้คืน (RPO 24 ชม.)

## อาการ
- health: `"database": "down"` (HTTP 503), หน้าเว็บขึ้น "เกิดข้อผิดพลาดในระบบ" ทุกหน้า
- log ของ api / worker: `Can't reach database server`, `ECONNREFUSED`, `too many clients`

## ตรวจสอบ
1. `$C ps postgres` — ต้อง `running`
2. `$C logs --tail=200 postgres`
   - `No space left on device` → ดิสก์เต็ม (`df -h`, `docker system df`)
   - `database system is shut down` / `PANIC` → ฐานข้อมูลเสีย
   - `FATAL: password authentication failed` → `POSTGRES_PASSWORD` ใน `infrastructure/docker/.env` กับ `DATABASE_URL` ใน `backend/.env.production` ไม่ตรงกัน
3. ทดสอบต่อตรง: `$DB -c 'select 1'`
4. จำนวน connection: `$DB -c 'select count(*) from pg_stat_activity'`

## แก้ไข
- container หยุด: `$C up -d postgres` แล้ว `$C restart api worker`
- ดิสก์เต็ม: ลบ log / image ที่ไม่ใช้ (`docker image prune`), ย้าย backup เก่าออก, ขยายดิสก์ — ห้ามลบไฟล์ใน volume `pgdata` เอง
- รหัสผ่านไม่ตรง: แก้ให้ตรงกัน แล้ว `$C up -d api worker`
- connection เต็ม: `$C restart api worker` (ปิด connection ค้าง) แล้วดูว่ามี worker / api รันซ้ำหลายตัวหรือไม่
- ฐานข้อมูลเสีย / เครื่องใหม่: ทำตาม [database-restore](database-restore.md)

## หลังกลับมา
- งานที่ค้างใน outbox จะถูกส่งต่อเอง — ตรวจตาม [outbox-failed](outbox-failed.md)
- ยืนยันอัตโนมัติที่เลยเวลาระหว่างล่ม จะยืนยันย้อนให้เองตามเวลาที่ควรเป็น (confirmed_at = เวลาส่งงาน + ชั่วโมงที่ตั้ง)
