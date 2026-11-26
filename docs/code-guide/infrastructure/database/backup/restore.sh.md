# `infrastructure/database/backup/restore.sh`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `infrastructure/database/backup/`](README.md) · ไฟล์จริง: [`infrastructure/database/backup/restore.sh`](../../../../../infrastructure/database/backup/restore.sh) · 92 บรรทัด

## ไฟล์นี้ทำอะไร

ทดสอบ restore ลงฐานข้อมูลชั่วคราว (--verify) หรือ restore ทับฐานข้อมูลจริง (หยุดระบบระหว่างทำ) แล้วสรุปจำนวนแถว

## ส่วนประกอบในไฟล์

| ส่วน | บรรทัด | คำอธิบาย |
|---|---|---|
| ฟังก์ชัน: `compose` | [12](../../../../../infrastructure/database/backup/restore.sh#L12) |  |
| ฟังก์ชัน: `app` | [13](../../../../../infrastructure/database/backup/restore.sh#L13) |  |
| ฟังก์ชัน: `psql_admin` | [14](../../../../../infrastructure/database/backup/restore.sh#L14) |  |
| ฟังก์ชัน: `log` | [15](../../../../../infrastructure/database/backup/restore.sh#L15) |  |
| ฟังก์ชัน: `usage` | [17](../../../../../infrastructure/database/backup/restore.sh#L17) | วิธีใช้คำสั่ง |
| ฟังก์ชัน: `restore_into` | [48](../../../../../infrastructure/database/backup/restore.sh#L48) | สร้างฐานข้อมูลเปล่าแล้ว restore (--exit-on-error: พังกลางทาง = หยุด ไม่ได้ข้อมูลครึ่ง ๆ) |
| ฟังก์ชัน: `summary` | [57](../../../../../infrastructure/database/backup/restore.sh#L57) | จำนวนแถวของตารางหลัก |
