# Runbook: nas-full

ไฟล์แนบ (รูป / เอกสารของ Request และ Work Order) อยู่บน NAS ที่ mount ผ่าน NFS ไว้ที่ `NAS_PATH` (ใน container คือ `/data/files`)

## อาการ
- อัปโหลดรูป / ไฟล์แล้วขึ้น "เกิดข้อผิดพลาดในระบบ" (log ของ api: `ENOSPC`, `EROFS`, `EACCES`, `Stale file handle`)
- เปิดรูป / ไฟล์เดิมแล้วขึ้น "ไม่พบไฟล์บนที่เก็บไฟล์" (log: `ไม่พบไฟล์บน NAS: ...`)
- health: `"storage": "down"`

## ตรวจสอบ
```bash
df -h "$NAS_PATH"                     # พื้นที่เหลือ
mount | grep "$NAS_PATH"              # ยัง mount อยู่ไหม (ไม่ mount = เขียนลงดิสก์ของ Server แทน!)
touch "$NAS_PATH/.write-test" && rm "$NAS_PATH/.write-test"   # เขียนได้ไหม
$C exec api ls /data/files            # container เห็น NAS ไหม
du -sh "$NAS_PATH"/requests "$NAS_PATH"/work-orders
```

## แก้ไข
- **NAS หลุด / Stale file handle**: `sudo umount -l "$NAS_PATH" && sudo mount "$NAS_PATH"` แล้ว `$C restart api worker`
  - ถ้าระหว่างหลุดมีไฟล์ถูกเขียนลงโฟลเดอร์ว่างบน Server ให้ย้ายไปไว้บน NAS (rsync) หลัง mount กลับ
- **สิทธิ์ไม่พอ (EACCES)**: container รันเป็น user `node` (uid 1000) — ตั้งสิทธิ์โฟลเดอร์บน NAS ให้ uid นี้เขียนได้
- **เต็ม**: ขยายพื้นที่บน NAS ก่อน (ทางแก้ระยะยาว) — ระหว่างนี้:
  - ลบ snapshot เก่าของ NAS / ไฟล์ที่ไม่เกี่ยวกับ BMS
  - ห้ามลบไฟล์ใน `requests/` หรือ `work-orders/` เอง — ไฟล์ผูกกับแถวในตาราง `attachments` (ลบไฟล์ผ่านหน้าเว็บเท่านั้น)
  - หาไฟล์ใหญ่: `$DB -c "select storage_key, size_bytes/1048576 as mb from attachments order by size_bytes desc limit 20"`
- ลดขนาดไฟล์ที่รับในอนาคต: `MAX_UPLOAD_MB` ใน `backend/.env.production` แล้ว `$C up -d api`

## ป้องกัน
- ตั้งแจ้งเตือนพื้นที่ NAS ที่ 80% (ที่ระบบของ NAS เอง)
- ประมาณการ: รูปละ ~3 MB (หน้าเว็บย่อให้แล้ว), เก็บ 5 ปี — `docs/deployment/capacity-plan.md`
