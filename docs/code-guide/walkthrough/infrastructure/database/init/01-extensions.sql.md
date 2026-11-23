# `infrastructure/database/init/01-extensions.sql`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`infrastructure/database/init/01-extensions.sql`](../../../../../../infrastructure/database/init/01-extensions.sql) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

คำสั่ง SQL ที่ PostgreSQL รันครั้งแรกตอนสร้างฐานข้อมูล — ยังไม่ได้ทำ

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (5 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 6**

```sql
-- extension ที่ต้องใช้ (รันครั้งแรกตอนสร้าง container)
```

คอมเมนต์: ใช้เปิดส่วนเสริมที่ต้องใช้

**บรรทัด 7**

```sql
-- TODO: CREATE EXTENSION IF NOT EXISTS pgcrypto;
```

ป้ายยังไม่ได้ทำ: ตัวอย่างคำสั่งเปิดส่วนเสริม pgcrypto (ฟังก์ชันเข้ารหัส/สุ่มรหัส)
