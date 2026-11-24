# `infrastructure/database/init/01-extensions.sql`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `infrastructure/database/init/`](README.md) · ไฟล์จริง: [`infrastructure/database/init/01-extensions.sql`](../../../../../infrastructure/database/init/01-extensions.sql)

## ไฟล์นี้ทำอะไร

คำสั่ง SQL ที่ PostgreSQL รันครั้งแรกตอนสร้างฐานข้อมูล — ยังไม่ได้ทำ

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```sql
-- extension ที่ต้องใช้ (รันครั้งแรกตอนสร้าง container)
```

คอมเมนต์: ใช้เปิดส่วนเสริมที่ต้องใช้

**บรรทัด 2**

```sql
-- TODO: CREATE EXTENSION IF NOT EXISTS pgcrypto;
```

ป้ายยังไม่ได้ทำ: ตัวอย่างคำสั่งเปิดส่วนเสริม pgcrypto (ฟังก์ชันเข้ารหัส/สุ่มรหัส)
