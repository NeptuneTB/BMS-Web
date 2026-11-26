# `backend/src/modules/inspection-occurrences/`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์แม่](../README.md)

หัวใจของระบบ: Request / งานตรวจ, การเปลี่ยนสถานะและยืนยันงาน, รอบตรวจซ้ำ, คำขอเลื่อน/ข้ามรอบ, ปฏิทิน และ My Request

## โฟลเดอร์ย่อย

| โฟลเดอร์ | จำนวนไฟล์ | มีอะไร |
|---|---|---|
| [`dto/`](dto/README.md) | 4 | แบบฟอร์มข้อมูลของ Request: สร้าง แก้ไขแต่ละส่วน ตัวกรอง และคำขอเลื่อน/ข้ามรอบ |
| [`entities/`](entities/README.md) | 1 | รูปแบบข้อมูล Request ที่ส่งให้หน้าเว็บ |
| [`tests/`](tests/README.md) | 1 | ชุดทดสอบกฎการเปลี่ยนสถานะ / การยืนยัน / ฟอร์มตรวจ |

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`auto-confirm.service.ts`](auto-confirm.service.ts.md) | ยืนยันงานอัตโนมัติ: งานที่ "รอการยืนยัน" ซึ่งตั้งเวลายืนยันอัตโนมัติไว้และครบเวลาแล้ว → เปลี่ยนเป็น "เสร็จสิ้น" (Worker เรียกทุก 5 นาที) |
| [`calendar.controller.ts`](calendar.controller.ts.md) | API ปฏิทิน: ปฏิทินหลัก (ทุกอุปกรณ์) และปฏิทินของอุปกรณ์เดียว ตามช่วงเดือน |
| [`calendar.service.ts`](calendar.service.ts.md) | ดึงรายการ Request ในช่วงวันที่สำหรับแสดงบนปฏิทิน |
| [`inspection-occurrences.module.ts`](inspection-occurrences.module.ts.md) | ทะเบียนโมดูล Request / รอบตรวจ / ปฏิทิน / My Request / คำขอเลื่อน-ข้ามรอบ |
| [`my-requests.controller.ts`](my-requests.controller.ts.md) | API My Request: รายการที่ตัวเองแจ้ง (Admin / Super Admin) |
| [`record.mapper.ts`](record.mapper.ts.md) | แปลงแถวในฐานข้อมูลเป็นรูปแบบที่หน้าเว็บใช้ (เวลาเป็นตัวเลข, ผู้ลงนาม, ไฟล์แนบ, รอบตรวจ) |
| [`records.controller.ts`](records.controller.ts.md) | API ของ Request: รายการ, รายละเอียด, เพิ่ม, แก้แต่ละส่วน, เปลี่ยนสถานะ, ส่งงาน / ยืนยัน / ส่งกลับ, Duplicate, ลบ, งานที่กำลังจะมาถึง |
| [`records.repository.ts`](records.repository.ts.md) | อ่าน / เขียน Request ในฐานข้อมูล |
| [`records.service.ts`](records.service.ts.md) | กฎของ Request: ใครแก้ / เปลี่ยนสถานะอะไรได้, ช่างส่งงานเป็น "รอการยืนยัน" แล้ว Admin ยืนยัน / ส่งกลับ, ตรวจฟอร์มไฟฟ้า, ตั้งรอบตรวจ, เขียน event ลง outbox |
| [`recurrence.service.ts`](recurrence.service.ts.md) | รอบตรวจซ้ำ: เมื่อรายการที่ตั้งรอบไว้ปิดรอบ (เสร็จสิ้น / ข้ามรอบ) → สร้างรายการของรอบถัดไป โดยนับจากวันที่กำหนดของรอบแรก (Worker เรียก) |
| [`schedule-changes.controller.ts`](schedule-changes.controller.ts.md) | API คำขอเลื่อน / ข้ามรอบ: ช่างยื่นคำขอของรายการ, Admin ดูรายการคำขอทั้งหมดและอนุมัติ / ปฏิเสธ |
| [`schedule-changes.service.ts`](schedule-changes.service.ts.md) | กฎของคำขอเลื่อน / ข้ามรอบ: ยื่นได้เฉพาะงานที่ยังค้าง, ห้ามซ้อนคำขอ, อนุมัติแล้วเลื่อนวัน หรือข้ามรอบ (และสร้างรอบถัดไป) |
