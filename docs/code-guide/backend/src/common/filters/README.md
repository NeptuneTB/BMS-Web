# `backend/src/common/filters/`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์แม่](../README.md)

ตัวแปลง error ทุกชนิดให้เป็นข้อความรูปแบบเดียวกันก่อนส่งให้หน้าเว็บ

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`http-exception.filter.ts`](http-exception.filter.ts.md) | ตัวจัดการ error กลาง: แปลง error ทุกชนิดเป็นรูปแบบเดียวกัน ไม่เปิดเผยรายละเอียดภายใน (stack trace) และบันทึก log เมื่อเป็น error ของระบบ |
| [`prisma-exception.filter.spec.ts`](prisma-exception.filter.spec.ts.md) | ชุดทดสอบตัวแปลง error ของฐานข้อมูล (ข้อมูลซ้ำ → 409, ไม่พบ → 404) |
| [`prisma-exception.filter.ts`](prisma-exception.filter.ts.md) | แปลง error จากฐานข้อมูลเป็นข้อความภาษาไทยที่เข้าใจได้: ข้อมูลซ้ำ / อ้างอิงข้อมูลที่ไม่มี → 409, ไม่พบข้อมูล → 404 (แทน 500) |
