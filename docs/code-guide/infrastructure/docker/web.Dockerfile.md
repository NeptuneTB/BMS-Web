# `infrastructure/docker/web.Dockerfile`

> [หน้ารวม](../../README.md) · [โฟลเดอร์ `infrastructure/docker/`](README.md) · ไฟล์จริง: [`infrastructure/docker/web.Dockerfile`](../../../../infrastructure/docker/web.Dockerfile)

## ไฟล์นี้ทำอะไร

สูตรสร้างกล่อง (container) สำหรับเสิร์ฟหน้าเว็บบนเครื่องจริง — ยังไม่ได้ทำ

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```dockerfile
# React build -> Nginx static
```

คอมเมนต์: build หน้าเว็บ React แล้วให้ Nginx เสิร์ฟไฟล์

**บรรทัด 2**

```dockerfile
# TODO: multi-stage build (deps -> build -> runtime), รันด้วย non-root user
```

ป้ายยังไม่ได้ทำ: สร้างแบบหลายขั้น และรันด้วยผู้ใช้ที่ไม่ใช่ผู้ดูแลระบบ
