# `infrastructure/database/backup/`

[หน้ารวม](../../../README.md) · [โฟลเดอร์แม่](../README.md)

backup / ตรวจ backup / ทดสอบ restore / restore ฐานข้อมูล และตัวอย่าง cron

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`_env.sh`](_env.sh.md) | ตัวช่วยที่สคริปต์ backup ใช้ร่วมกัน: อ่านค่าตั้งจากไฟล์ .env ของระบบจริง (ไม่ทับค่าที่ตั้งไว้แล้ว) |
| [`backup.sh`](backup.sh.md) | backup ฐานข้อมูล (pg_dump + checksum + ตรวจว่าเปิดไฟล์ได้), snapshot ไฟล์แนบ (rsync), ลบ backup เก่า และส่งสถานะไป Uptime Kuma (ถ้าเปิด Monitoring) |
| [`bms-backup.cron`](bms-backup.cron.md) | ตัวอย่าง cron: backup ทุกคืน 02:30 และตรวจ backup ทุกเช้า 08:00 |
| [`check-backup.sh`](check-backup.sh.md) | ตรวจว่า backup ล่าสุดไม่เก่ากว่า 26 ชั่วโมง (เก่ากว่า = แจ้งผิดพลาด) |
| [`restore.sh`](restore.sh.md) | ทดสอบ restore ลงฐานข้อมูลชั่วคราว (--verify) หรือ restore ทับฐานข้อมูลจริง (หยุดระบบระหว่างทำ) แล้วสรุปจำนวนแถว |
