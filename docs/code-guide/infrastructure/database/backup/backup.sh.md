# `infrastructure/database/backup/backup.sh`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `infrastructure/database/backup/`](README.md) · ไฟล์จริง: [`infrastructure/database/backup/backup.sh`](../../../../../infrastructure/database/backup/backup.sh) · 54 บรรทัด

## ไฟล์นี้ทำอะไร

backup ฐานข้อมูล (pg_dump + checksum + ตรวจว่าเปิดไฟล์ได้), snapshot ไฟล์แนบ (rsync), ลบ backup เก่า และส่งสถานะไป Uptime Kuma (ถ้าเปิด Monitoring)

## ส่วนประกอบในไฟล์

| ส่วน | บรรทัด | คำอธิบาย |
|---|---|---|
| ฟังก์ชัน: `compose` | [19](../../../../../infrastructure/database/backup/backup.sh#L19) |  |
| ฟังก์ชัน: `log` | [20](../../../../../infrastructure/database/backup/backup.sh#L20) |  |
