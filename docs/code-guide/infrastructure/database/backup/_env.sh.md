# `infrastructure/database/backup/_env.sh`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `infrastructure/database/backup/`](README.md) · ไฟล์จริง: [`infrastructure/database/backup/_env.sh`](../../../../../infrastructure/database/backup/_env.sh) · 12 บรรทัด

## ไฟล์นี้ทำอะไร

ตัวช่วยที่สคริปต์ backup ใช้ร่วมกัน: อ่านค่าตั้งจากไฟล์ .env ของระบบจริง (ไม่ทับค่าที่ตั้งไว้แล้ว)

## ส่วนประกอบในไฟล์

| ส่วน | บรรทัด | คำอธิบาย |
|---|---|---|
| ฟังก์ชัน: `load_env` | [3](../../../../../infrastructure/database/backup/_env.sh#L3) | ใช้ร่วมกันใน backup.sh / restore.sh / check-backup.sh (source — ไม่ได้รันตรง) อ่านค่าจาก infrastructure/docker/.env โดยไม่ทับค่าที่ตั้งมาแล้วจาก env / cron |
