# `infrastructure/docker/web.Dockerfile`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`infrastructure/docker/web.Dockerfile`](../../../../../infrastructure/docker/web.Dockerfile) · [กลับหน้ารวม](../../README.md)

## ภาพรวม

สูตรสร้างกล่อง (container) สำหรับเสิร์ฟหน้าเว็บบนเครื่องจริง — ยังไม่ได้ทำ

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (5 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 6**

```dockerfile
# React build -> Nginx static
```

คอมเมนต์: build หน้าเว็บ React แล้วให้ Nginx เสิร์ฟไฟล์

**บรรทัด 7**

```dockerfile
# TODO: multi-stage build (deps -> build -> runtime), รันด้วย non-root user
```

ป้ายยังไม่ได้ทำ: สร้างแบบหลายขั้น และรันด้วยผู้ใช้ที่ไม่ใช่ผู้ดูแลระบบ
