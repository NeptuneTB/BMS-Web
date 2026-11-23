# `infrastructure/nginx/nginx.conf`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`infrastructure/nginx/nginx.conf`](../../../../../infrastructure/nginx/nginx.conf) · [กลับหน้ารวม](../../README.md)

## ภาพรวม

ค่าตั้ง Nginx (ตัวรับคำขอหน้าบ้านบนเครื่องจริง) — ยังไม่ได้ทำ

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (5 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 6**

```nginx
# Reverse proxy: / -> frontend static, /api -> NestJS API
```

คอมเมนต์: หน้าที่ของ Nginx — ส่ง / ไปที่ไฟล์หน้าเว็บ และส่ง /api ไปที่ NestJS API

**บรรทัด 7**

```nginx
# TODO: TLS (ใบรับรองภายในองค์กร), security headers, client_max_body_size ตาม MAX_UPLOAD_MB, rate limit
```

ป้ายยังไม่ได้ทำ: ใบรับรอง HTTPS ขององค์กร, หัวข้อความปลอดภัย, จำกัดขนาดไฟล์อัปโหลด, จำกัดจำนวนคำขอ
