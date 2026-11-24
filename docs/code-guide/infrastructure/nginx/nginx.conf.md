# `infrastructure/nginx/nginx.conf`

> [หน้ารวม](../../README.md) · [โฟลเดอร์ `infrastructure/nginx/`](README.md) · ไฟล์จริง: [`infrastructure/nginx/nginx.conf`](../../../../infrastructure/nginx/nginx.conf)

## ไฟล์นี้ทำอะไร

ค่าตั้ง Nginx (ตัวรับคำขอหน้าบ้านบนเครื่องจริง) — ยังไม่ได้ทำ

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```nginx
# Reverse proxy: / -> frontend static, /api -> NestJS API
```

คอมเมนต์: หน้าที่ของ Nginx — ส่ง / ไปที่ไฟล์หน้าเว็บ และส่ง /api ไปที่ NestJS API

**บรรทัด 2**

```nginx
# เปิดสู่ Internet (ADR-0004): ใบรับรอง TLS จาก CA สาธารณะ (Let's Encrypt), redirect 80 -> 443
```

คอมเมนต์: เว็บเปิดสู่ Internet (ADR-0004) จึงใช้ใบรับรอง HTTPS จาก CA สาธารณะ (เช่น Let's Encrypt) และส่งคำขอ http (80) ไป https (443)

**บรรทัด 3**

```nginx
# TODO: TLS, security headers (HSTS ฯลฯ), client_max_body_size ตาม MAX_UPLOAD_MB, rate limit (โดยเฉพาะ /api/v1/auth/login)
```

ป้ายยังไม่ได้ทำ: ตั้ง HTTPS, หัวข้อความปลอดภัย (เช่น HSTS), จำกัดขนาดไฟล์อัปโหลด, จำกัดจำนวนคำขอ (โดยเฉพาะหน้าล็อกอิน)
