# `backend/src/common/enums/`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์แม่](../README.md)

รายการตัวเลือกตายตัว: บทบาท, หมวดอุปกรณ์, สถานะงาน, สถานะ Work Order, หน่วยของรอบตรวจ, ชนิดแจ้งเตือน

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`approval.enum.ts`](approval.enum.ts.md) | ตัวเลือกสถานะการอนุมัติ (รอ / อนุมัติ / ปฏิเสธ) และชนิดคำขอเปลี่ยนรอบ (เลื่อน / ข้าม) |
| [`device-category.enum.ts`](device-category.enum.ts.md) | ตัวเลือกหมวดอุปกรณ์ (UPS / Battery / Chiller / Electrical) และชนิดฟอร์มตรวจ (std / trafo / mdb / hv) |
| [`notification-type.enum.ts`](notification-type.enum.ts.md) | ชนิดแจ้งเตือนในกระดิ่ง (ใกล้ถึงกำหนด, เลยกำหนด, รอยืนยัน, Work Order ใหม่ ฯลฯ) |
| [`record-status.enum.ts`](record-status.enum.ts.md) | สถานะของ Request (รอดำเนินการ → กำลังดำเนินการ → รอการยืนยัน → เสร็จสิ้น ฯลฯ) และกลุ่มสถานะ "ยังค้าง" / "ปิดรอบแล้ว" |
| [`recurrence.enum.ts`](recurrence.enum.ts.md) | หน่วยของรอบตรวจซ้ำ (วัน / สัปดาห์ / เดือน / ปี) |
| [`role.enum.ts`](role.enum.ts.md) | บทบาทผู้ใช้ 4 แบบ: SUPER_ADMIN / ADMIN / TECHNICIAN / VIEWER |
| [`work-order-status.enum.ts`](work-order-status.enum.ts.md) | สถานะ Work Order (เปิด → มอบหมาย → กำลังทำ → รออนุมัติปิด → ปิด / ยกเลิก), กลุ่มสถานะที่ยังไม่จบ และระดับความเร่งด่วน |
