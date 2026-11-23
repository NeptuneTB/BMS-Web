# `infrastructure/docker/api.Dockerfile`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`infrastructure/docker/api.Dockerfile`](../../../../../infrastructure/docker/api.Dockerfile) · [กลับหน้ารวม](../../README.md)

## ภาพรวม

สูตรสร้างกล่อง (container) สำหรับรัน API บนเครื่องจริง — ยังไม่ได้ทำ

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (5 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 6**

```dockerfile
# NestJS API
```

คอมเมนต์: สำหรับ NestJS API

**บรรทัด 7**

```dockerfile
# TODO: multi-stage build (deps -> build -> runtime), รันด้วย non-root user
```

ป้ายยังไม่ได้ทำ: สร้างแบบหลายขั้น (ติดตั้ง → build → รัน) และรันด้วยผู้ใช้ที่ไม่ใช่ผู้ดูแลระบบ (ปลอดภัยกว่า)
