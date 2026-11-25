# Runbook: backup-failed

backup รายวันด้วย `infrastructure/database/backup/backup.sh` (cron: `bms-backup.cron`) — RPO 24 ชม.

## อาการ
- `check-backup.sh` แจ้ง `BACKUP FAIL` (backup ล่าสุดเก่ากว่า 26 ชม. หรือไม่มีไฟล์)
- `/var/log/bms-backup.log` มีบรรทัด `[backup] FAILED ...`

## ตรวจสอบ
```bash
tail -50 /var/log/bms-backup.log
infrastructure/database/backup/check-backup.sh
cat "$BACKUP_DIR/last-success"; ls -lh "$BACKUP_DIR/db" | tail
df -h "$BACKUP_DIR"
grep bms-backup /var/log/syslog | tail      # cron ได้รันไหม
```

| ข้อความ | สาเหตุ |
|---|---|
| `service "postgres" is not running` | ฐานข้อมูลไม่ได้รัน → [postgres-down](postgres-down.md) |
| `No space left on device` | ที่เก็บ backup เต็ม |
| `role ... does not exist` / `password authentication failed` | `POSTGRES_USER` ใน `infrastructure/docker/.env` ผิด |
| `ไม่พบ NAS_PATH` / `rsync: ... Permission denied` | NAS ไม่ได้ mount หรือ user ของ cron อ่านไฟล์ไม่ได้ → [nas-full](nas-full.md) |
| ไม่มี log เลย | cron ไม่ได้รัน: ดู `/etc/cron.d/bms-backup` (user / path ถูกไหม, ไฟล์ต้องไม่มีนามสกุล และเป็นของ root) |

## แก้ไข
1. แก้สาเหตุ แล้วรันเองทันที (ไม่ต้องรอรอบถัดไป):
   ```bash
   BACKUP_DIR=... FILES_BACKUP_DIR=... infrastructure/database/backup/backup.sh
   infrastructure/database/backup/check-backup.sh
   ```
2. ที่เก็บเต็ม: ลด `BACKUP_RETENTION_DAYS` หรือย้าย backup เก่าไปที่อื่น — เก็บอย่างน้อย 7 วันล่าสุดไว้เสมอ
3. ทดสอบว่าไฟล์ใหม่ใช้ได้: `infrastructure/database/backup/restore.sh --verify "$BACKUP_DIR/db/<ไฟล์ล่าสุด>.dump"`

## ป้องกัน
- เก็บ backup คนละดิสก์ / คนละเครื่องกับฐานข้อมูล และคัดลอกออกนอกห้อง Server อย่างน้อยสัปดาห์ละครั้ง
- ทดสอบ restore (`--verify`) ทุกเดือน — backup ที่ไม่เคยทดสอบ restore ถือว่ายังไม่มี
