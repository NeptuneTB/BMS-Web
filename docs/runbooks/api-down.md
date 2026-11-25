# Runbook: api-down

## อาการ
- เปิดเว็บแล้วขึ้น 502 Bad Gateway / 504 / หน้าเว็บโหลดได้แต่ทุกอย่างขึ้น "เชื่อมต่อ server ไม่ได้"
- `GET /api/v1/health` ไม่ตอบ หรือได้ 503

## ตรวจสอบ
1. container: `$C ps` — `api` ต้องเป็น `running` (ถ้า `restarting` = เริ่มแล้วล้มวนไปเรื่อย ๆ)
2. log: `$C logs --tail=200 api`
   - `JWT_SECRET ต้องตั้ง...` / `COOKIE_SECURE ต้องเป็น true...` / `UPLOAD_FILE_EXTENSIONS มีนามสกุล...` / `PASSWORD_MIN_LENGTH...` → ค่าใน `backend/.env.production` ผิด (API ไม่ยอมเริ่ม)
   - `Can't reach database` / `ECONNREFUSED ...:5432` → [postgres-down](postgres-down.md)
   - `The table ... does not exist` / `column ... does not exist` → ยังไม่ได้รัน migration หลังอัปเดตเวอร์ชัน
3. health (ถ้า API ตอบ): ดูว่าส่วนไหน `down` แล้วไป runbook ของส่วนนั้น
4. Nginx: `$C logs --tail=100 web` — `connect() failed (111: Connection refused) while connecting to upstream` = Nginx ทำงาน แต่ API ไม่ตอบ

## แก้ไข
- ค่าตั้งผิด: แก้ `backend/.env.production` แล้ว `$C up -d api worker`
- ยังไม่ migrate: `$C run --rm api npm run prisma:deploy` แล้ว `$C up -d api worker`
- ค้าง / หน่วยความจำเต็ม: `$C restart api`
- หลังอัปเดตเวอร์ชันแล้วพัง: กลับไป commit ก่อนหน้า (`git checkout <tag>`) → `$C build api` → `$C up -d api worker` — ถ้า migration ใหม่รันไปแล้วและเวอร์ชันเก่าใช้ไม่ได้ ให้ restore ฐานข้อมูลจาก backup ก่อนอัปเดต ([database-restore](database-restore.md))

## ตรวจว่าหายแล้ว
`curl -sk https://<โดเมน>/api/v1/health` ได้ `"status":"ok"` และล็อกอินบนเว็บได้
