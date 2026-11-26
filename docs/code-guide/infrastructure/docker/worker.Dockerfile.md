# `infrastructure/docker/worker.Dockerfile`

[หน้ารวม](../../README.md) · [โฟลเดอร์ `infrastructure/docker/`](README.md) · ไฟล์จริง: [`infrastructure/docker/worker.Dockerfile`](../../../../infrastructure/docker/worker.Dockerfile) · 5 บรรทัด

## ไฟล์นี้ทำอะไร

บันทึกว่า Worker ใช้ image เดียวกับ API (แค่เปลี่ยนคำสั่งเริ่มเป็น node dist/worker.js)

## ส่วนประกอบในไฟล์

| ส่วน | บรรทัด | คำอธิบาย |
|---|---|---|
| ขั้นตอน build (stage): `bms-api:latest` | [4](../../../../infrastructure/docker/worker.Dockerfile#L4) | Worker ใช้ image เดียวกับ API (api.Dockerfile) แค่เปลี่ยนคำสั่งเป็น node dist/worker.js docker-compose.yml ตั้ง command ให้แล้ว — ไฟล์นี้มีไว้เผื่อ build แยก build: docker build -f infrastructure/docker/worker.Dockerfile -t bms-worker . |
