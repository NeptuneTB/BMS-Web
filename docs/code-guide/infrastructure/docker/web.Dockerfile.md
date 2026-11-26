# `infrastructure/docker/web.Dockerfile`

[หน้ารวม](../../README.md) · [โฟลเดอร์ `infrastructure/docker/`](README.md) · ไฟล์จริง: [`infrastructure/docker/web.Dockerfile`](../../../../infrastructure/docker/web.Dockerfile) · 25 บรรทัด

## ไฟล์นี้ทำอะไร

สูตรสร้าง image ของเว็บ: build หน้าเว็บ (ต่อ backend จริง) แล้วใส่ลง Nginx พร้อมค่าตั้ง

## ส่วนประกอบในไฟล์

| ส่วน | บรรทัด | คำอธิบาย |
|---|---|---|
| ขั้นตอน build (stage): `build` | [5](../../../../infrastructure/docker/web.Dockerfile#L5) | ---- 1) build หน้าเว็บ (ต่อ backend จริง ไม่ใช้ข้อมูลจำลอง) ---- |
| ขั้นตอน build (stage): `nginx:1.27-alpine` | [18](../../../../infrastructure/docker/web.Dockerfile#L18) | ---- 2) Nginx ---- |
