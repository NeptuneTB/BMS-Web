# `infrastructure/docker/api.Dockerfile`

> [หน้ารวม](../../README.md) · [โฟลเดอร์ `infrastructure/docker/`](README.md) · ไฟล์จริง: [`infrastructure/docker/api.Dockerfile`](../../../../infrastructure/docker/api.Dockerfile)

## ไฟล์นี้ทำอะไร

สูตรสร้างกล่อง (container) สำหรับรัน API บนเครื่องจริง — ยังไม่ได้ทำ

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```dockerfile
# NestJS API
```

คอมเมนต์: สำหรับ NestJS API

**บรรทัด 2**

```dockerfile
# TODO: multi-stage build (deps -> build -> runtime), รันด้วย non-root user
```

ป้ายยังไม่ได้ทำ: สร้างแบบหลายขั้น (ติดตั้ง → build → รัน) และรันด้วยผู้ใช้ที่ไม่ใช่ผู้ดูแลระบบ (ปลอดภัยกว่า)
