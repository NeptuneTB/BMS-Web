# Worker ใช้ image เดียวกับ API (api.Dockerfile) แค่เปลี่ยนคำสั่งเป็น node dist/worker.js
# docker-compose.yml ตั้ง command ให้แล้ว — ไฟล์นี้มีไว้เผื่อ build แยก
# build: docker build -f infrastructure/docker/worker.Dockerfile -t bms-worker .
FROM bms-api:latest
CMD ["node", "dist/worker.js"]
