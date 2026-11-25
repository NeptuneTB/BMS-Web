# Runbook: database-restore

กู้คืนฐานข้อมูล (+ ไฟล์แนบ) จาก backup ของ `backup.sh` — RTO 4 ชม.

## ใช้เมื่อ
- ฐานข้อมูลเสีย / Server ใหม่ / ดิสก์เสีย
- ข้อมูลถูกลบหรือแก้ผิดจำนวนมาก (ถ้าแค่บางรายการ ให้ restore ลงฐานข้อมูลแยก แล้วคัดลอกเฉพาะที่ต้องการ — ข้อ "กู้บางส่วน")

ข้อมูลที่เกิดหลัง backup ล่าสุดจะหาย (สูงสุด 24 ชม.) — แจ้งผู้ใช้ให้บันทึกงานของช่วงนั้นใหม่

## 1. เลือกไฟล์ และทดสอบก่อน
```bash
ls -lh "$BACKUP_DIR/db"            # bms-<เวลา UTC>.dump — เลือกชุดก่อนเกิดปัญหา
F="$BACKUP_DIR/db/bms-20261125T023000Z.dump"
infrastructure/database/backup/restore.sh --verify "$F"   # restore ลงฐานข้อมูลชั่วคราว แสดงจำนวนแถว แล้วลบทิ้ง
```
ตรวจตัวเลข (users / equipment / maintenance_requests / work_orders) ว่าสมเหตุสมผล

## 2. Restore ทับฐานข้อมูลจริง
แจ้งผู้ใช้ก่อน — ระหว่างนี้เข้าระบบไม่ได้ (ปกติไม่กี่นาที)

ถ้าฐานข้อมูลเดิมยังเปิดได้ ให้ backup สภาพปัจจุบันเก็บไว้ก่อน (เผื่อต้องย้อน): `infrastructure/database/backup/backup.sh`

```bash
infrastructure/database/backup/restore.sh --yes "$F"
```
สคริปต์จะ: ตรวจ checksum → หยุด api / worker → ลบแล้วสร้างฐานข้อมูลใหม่ → restore → `prisma migrate deploy` → เปิด api / worker

Server ใหม่: ติดตั้งตาม `docs/deployment/README.md` ถึงขั้น `$C up -d postgres redis` (ไม่ต้อง seed) แล้วค่อยรันคำสั่งข้างบน

## 3. ไฟล์แนบ (ถ้า NAS เสียด้วย)
```bash
ls "$FILES_BACKUP_DIR"            # snapshot รายวัน — เลือกวันเดียวกับ backup ฐานข้อมูล
rsync -a "$FILES_BACKUP_DIR/20261125T023000Z/" "$NAS_PATH/"
```
ใช้ snapshot วันเดียวกันกับฐานข้อมูล — ไฟล์ที่ไม่มีแถวใน `attachments` ไม่เป็นอันตราย (แค่กินที่), แถวที่ไม่มีไฟล์จะเปิดไม่ได้ (ขึ้น "ไม่พบไฟล์")
ถ้าใช้ snapshot ของ NAS เอง ให้กู้จากระบบของ NAS แทน

## 4. ตรวจหลัง restore
- `curl -sk https://<โดเมน>/api/v1/health` ได้ `ok`
- ล็อกอินบนเว็บ เปิด Request / Work Order ล่าสุด และเปิดรูปได้
- session เดิมยังใช้ได้ถ้า `JWT_SECRET` เดิม — ถ้าเปลี่ยน ผู้ใช้ต้องล็อกอินใหม่
- outbox: ตรวจตาม [outbox-failed](outbox-failed.md) (event ที่ค้างตอน backup จะถูกส่งต่อ)

## กู้บางส่วน (ไม่หยุดระบบ)
```bash
infrastructure/database/backup/restore.sh --yes --target-db bms_restore "$F"
$C exec postgres psql -U bms -d bms_restore     # ดู / คัดลอกข้อมูลที่ต้องการกลับ (ระวัง FK)
$C exec -T postgres psql -U bms -d postgres -c 'drop database bms_restore'   # ลบเมื่อเสร็จ
```

## ซ้อมทุกเดือน
รัน `restore.sh --verify` กับ backup ล่าสุด และจดเวลาที่ใช้ — ทุก 6 เดือนซ้อม restore เต็มบนเครื่องทดสอบ (ข้อ 2–4) เพื่อยืนยัน RTO 4 ชม.
