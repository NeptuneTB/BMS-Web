# `infrastructure/nginx/conf.d/bms.conf`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`infrastructure/nginx/conf.d/bms.conf`](../../../../../../infrastructure/nginx/conf.d/bms.conf) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

เส้นทางของ BMS ใน Nginx — ยังไม่ได้ทำ

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (5 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 6**

```nginx
# TODO: server { listen 443 ssl; location / { ... } location /api/ { proxy_pass http://api:3000; } }
```

ป้ายยังไม่ได้ทำ พร้อมโครงตัวอย่าง: รับคำขอ HTTPS พอร์ต 443 / ส่วน / ไปหน้าเว็บ / ส่วน /api/ ส่งต่อไปที่ API พอร์ต 3000
