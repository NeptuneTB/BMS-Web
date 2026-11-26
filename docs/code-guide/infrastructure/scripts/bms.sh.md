# `infrastructure/scripts/bms.sh`

[หน้ารวม](../../README.md) · [โฟลเดอร์ `infrastructure/scripts/`](README.md) · ไฟล์จริง: [`infrastructure/scripts/bms.sh`](../../../../infrastructure/scripts/bms.sh) · 167 บรรทัด

## ไฟล์นี้ทำอะไร

คำสั่งจัดการระบบจริงทั้งหมด: init (สร้างค่าตั้ง), deploy / update, create-admin, start / stop / restart, status, logs, backup, check, restore, psql

## ส่วนประกอบในไฟล์

| ส่วน | บรรทัด | คำอธิบาย |
|---|---|---|
| ฟังก์ชัน: `usage` | [5](../../../../infrastructure/scripts/bms.sh#L5) | วิธีใช้คำสั่ง |
| ฟังก์ชัน: `monitoring_on` | [37](../../../../infrastructure/scripts/bms.sh#L37) |  |
| ฟังก์ชัน: `compose` | [40](../../../../infrastructure/scripts/bms.sh#L40) | docker compose ของระบบจริง (+ Uptime Kuma เมื่อ MONITORING=true) |
| ฟังก์ชัน: `sync_monitor` | [47](../../../../infrastructure/scripts/bms.sh#L47) | MONITORING=false: เอา container monitor ที่เคยเปิดไว้ออก (ข้อมูลใน volume kumadata ยังอยู่) |
| ฟังก์ชัน: `log` | [51](../../../../infrastructure/scripts/bms.sh#L51) |  |
| ฟังก์ชัน: `die` | [52](../../../../infrastructure/scripts/bms.sh#L52) |  |
| ฟังก์ชัน: `need_env` | [53](../../../../infrastructure/scripts/bms.sh#L53) |  |
| ฟังก์ชัน: `env_value` | [56](../../../../infrastructure/scripts/bms.sh#L56) |  |
| ฟังก์ชัน: `web_port` | [57](../../../../infrastructure/scripts/bms.sh#L57) |  |
| ฟังก์ชัน: `wait_db` | [60](../../../../infrastructure/scripts/bms.sh#L60) | รอ PostgreSQL พร้อม (สูงสุด 60 วินาที) |
| ฟังก์ชัน: `cmd_init` | [70](../../../../infrastructure/scripts/bms.sh#L70) |  |
| ฟังก์ชัน: `cmd_deploy` | [124](../../../../infrastructure/scripts/bms.sh#L124) |  |
| ฟังก์ชัน: `cmd_status` | [140](../../../../infrastructure/scripts/bms.sh#L140) |  |
| คำสั่ง: `init` | [152](../../../../infrastructure/scripts/bms.sh#L152) |  |
| คำสั่ง: `deploy\|update` | [153](../../../../infrastructure/scripts/bms.sh#L153) |  |
| คำสั่ง: `create-admin` | [154](../../../../infrastructure/scripts/bms.sh#L154) |  |
| คำสั่ง: `start` | [155](../../../../infrastructure/scripts/bms.sh#L155) |  |
| คำสั่ง: `stop` | [156](../../../../infrastructure/scripts/bms.sh#L156) |  |
| คำสั่ง: `restart` | [157](../../../../infrastructure/scripts/bms.sh#L157) |  |
| คำสั่ง: `status` | [158](../../../../infrastructure/scripts/bms.sh#L158) |  |
| คำสั่ง: `logs` | [159](../../../../infrastructure/scripts/bms.sh#L159) |  |
| คำสั่ง: `backup` | [160](../../../../infrastructure/scripts/bms.sh#L160) |  |
| คำสั่ง: `check-backup` | [161](../../../../infrastructure/scripts/bms.sh#L161) |  |
| คำสั่ง: `check` | [162](../../../../infrastructure/scripts/bms.sh#L162) |  |
| คำสั่ง: `verify-backup` | [163](../../../../infrastructure/scripts/bms.sh#L163) |  |
| คำสั่ง: `restore` | [164](../../../../infrastructure/scripts/bms.sh#L164) |  |
| คำสั่ง: `psql` | [165](../../../../infrastructure/scripts/bms.sh#L165) |  |
