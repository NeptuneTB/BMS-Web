# `infrastructure/docker/api.Dockerfile`

[หน้ารวม](../../README.md) · [โฟลเดอร์ `infrastructure/docker/`](README.md) · ไฟล์จริง: [`infrastructure/docker/api.Dockerfile`](../../../../infrastructure/docker/api.Dockerfile) · 43 บรรทัด

## ไฟล์นี้ทำอะไร

สูตรสร้าง image ของ API / Worker: ติดตั้งแพ็กเกจและ build ในขั้นแรก แล้วคัดเฉพาะของที่ใช้ตอนรันลง image สุดท้าย

## ส่วนประกอบในไฟล์

| ส่วน | บรรทัด | คำอธิบาย |
|---|---|---|
| ขั้นตอน build (stage): `build` | [5](../../../../infrastructure/docker/api.Dockerfile#L5) | ---- 1) ติดตั้งแพ็กเกจทั้งหมด + build ---- |
| ขั้นตอน build (stage): `runtime` | [19](../../../../infrastructure/docker/api.Dockerfile#L19) | ---- 2) runtime: เฉพาะแพ็กเกจที่ใช้ตอนรัน ---- |
