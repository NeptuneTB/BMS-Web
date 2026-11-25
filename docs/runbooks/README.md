# Runbooks

วิธีรับมือเหตุขัดข้อง — เขียนสำหรับผู้ดูแล Server (ติดตั้งด้วย docker compose ตาม `docs/deployment/README.md`)

ทุกไฟล์ใช้ตัวแปรนี้ (รันที่โฟลเดอร์ของ repo บน Server เช่น `/opt/bms` — ถ้าใช้ไฟล์ค่าตั้งอื่น เช่น `.env.production` ให้เปลี่ยน `--env-file` และใส่ `ENV_FILE=` หน้าสคริปต์ backup):

```bash
C="docker compose -f infrastructure/docker/docker-compose.yml --env-file infrastructure/docker/.env --profile app"
DB="$C exec -T postgres psql -U bms -d building_maintenance"
BACKUP_DIR=/srv/backup/bms; FILES_BACKUP_DIR=/srv/backup/bms-files; NAS_PATH=/mnt/nas/bms-files   # ตามที่ตั้งไว้จริง (bms-backup.cron / .env)
```

| อาการ | Runbook |
|---|---|
| เปิดเว็บไม่ได้ / 502 / 503 | [api-down](api-down.md) |
| health บอก `database: down` | [postgres-down](postgres-down.md) |
| health บอก `redis: down` | [redis-down](redis-down.md) |
| ไม่มีแจ้งเตือนใหม่, รอบตรวจถัดไปไม่ถูกสร้าง | [worker-stopped](worker-stopped.md) |
| มี event ค้าง / `FAILED` ใน `outbox_events` | [outbox-failed](outbox-failed.md) |
| อัปโหลดไฟล์ไม่ได้ / health บอก `storage: down` | [nas-full](nas-full.md) |
| `check-backup.sh` แจ้ง BACKUP FAIL | [backup-failed](backup-failed.md) |
| ข้อมูลเสีย / หาย ต้องกู้คืน | [database-restore](database-restore.md) |

เป้าหมาย: RPO 24 ชม. (backup ทุกวัน), RTO 4 ชม. (open-questions ข้อ 13)

ตรวจภาพรวมเร็ว ๆ:

```bash
curl -sk https://<โดเมน>/api/v1/health        # { status, checks: { api, database, redis, storage } } — 503 = มีส่วนที่ล่ม
$C ps                                          # สถานะ container
$C logs --tail=100 api worker                  # log ล่าสุด
infrastructure/database/backup/check-backup.sh # backup ล่าสุด
```
