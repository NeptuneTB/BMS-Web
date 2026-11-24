# `infrastructure/nginx/conf.d/bms.conf`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `infrastructure/nginx/conf.d/`](README.md) · ไฟล์จริง: [`infrastructure/nginx/conf.d/bms.conf`](../../../../../infrastructure/nginx/conf.d/bms.conf)

## ไฟล์นี้ทำอะไร

เส้นทางของ BMS ใน Nginx — ยังไม่ได้ทำ

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```nginx
# TODO: server { listen 443 ssl; location / { ... } location /api/ { proxy_pass http://api:3000; } }
```

ป้ายยังไม่ได้ทำ พร้อมโครงตัวอย่าง: รับคำขอ HTTPS พอร์ต 443 / ส่วน / ไปหน้าเว็บ / ส่วน /api/ ส่งต่อไปที่ API พอร์ต 3000
