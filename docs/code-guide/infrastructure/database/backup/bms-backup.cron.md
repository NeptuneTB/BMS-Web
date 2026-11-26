# `infrastructure/database/backup/bms-backup.cron`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `infrastructure/database/backup/`](README.md) · ไฟล์จริง: [`infrastructure/database/backup/bms-backup.cron`](../../../../../infrastructure/database/backup/bms-backup.cron) · 7 บรรทัด

## ไฟล์นี้ทำอะไร

ตัวอย่าง cron: backup ทุกคืน 02:30 และตรวจ backup ทุกเช้า 08:00

## ส่วนประกอบในไฟล์

| ส่วน | บรรทัด | คำอธิบาย |
|---|---|---|
| ตั้งเวลา: `30 2 * * * bms /opt/bms/infrastructure/database/backup/back…` | [6](../../../../../infrastructure/database/backup/bms-backup.cron#L6) |  |
| ตั้งเวลา: `0 8 * * * bms /opt/bms/infrastructure/database/backup/check…` | [7](../../../../../infrastructure/database/backup/bms-backup.cron#L7) |  |
