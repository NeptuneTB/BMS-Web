# `infrastructure/docker/docker-compose.yml`

[หน้ารวม](../../README.md) · [โฟลเดอร์ `infrastructure/docker/`](README.md) · ไฟล์จริง: [`infrastructure/docker/docker-compose.yml`](../../../../infrastructure/docker/docker-compose.yml) · 79 บรรทัด

## ไฟล์นี้ทำอะไร

รวมทุก container ของระบบ: postgres, redis, api, worker, web (Nginx) และ monitor (Uptime Kuma — เปิดเมื่อ MONITORING=true) พร้อมที่เก็บข้อมูลถาวร

## ส่วนประกอบในไฟล์

| ส่วน | บรรทัด | คำอธิบาย |
|---|---|---|
| service (container): `postgres` | [7](../../../../infrastructure/docker/docker-compose.yml#L7) |  |
| service (container): `redis` | [20](../../../../infrastructure/docker/docker-compose.yml#L20) |  |
| service (container): `api` | [33](../../../../infrastructure/docker/docker-compose.yml#L33) | ---- ตัวระบบ (เปิดด้วย --profile app) — dev-up.sh เปิดแค่ postgres + redis ---- ค่าตั้งของ api / worker อยู่ใน backend/.env.production (คัดลอกจาก backend/.env.example แล้วแก้: NODE_ENV=production, DATABASE_URL ชี้ host postgres, REDIS_HOST=redis, FILE_STORAGE_ROOT=/data/files, JWT_SECRET ยาว >= 32 ตัวอักษร) NAS_PATH = path บน Server ที่ mount NAS ผ่าน NFS ไว้ (ADR-0004) |
| service (container): `worker` | [43](../../../../infrastructure/docker/docker-compose.yml#L43) |  |
| service (container): `web` | [52](../../../../infrastructure/docker/docker-compose.yml#L52) | Nginx: จุดเดียวที่ผู้ใช้เข้าถึง (HTTP) |
| service (container): `monitor` | [67](../../../../infrastructure/docker/docker-compose.yml#L67) | ตรวจระบบ + แจ้งเตือนเมื่อระบบล่ม / backup ไม่ผ่าน (Uptime Kuma) — ทางเลือก: เปิดด้วย MONITORING=true (bms.sh ใส่ --profile monitor ให้) หน้าตั้งค่าเปิดเฉพาะในเครื่อง (MONITOR_BIND) |
| ที่เก็บข้อมูลถาวร (volumes): `volumes` | [76](../../../../infrastructure/docker/docker-compose.yml#L76) |  |
