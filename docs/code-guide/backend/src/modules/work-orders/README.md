# `backend/src/modules/work-orders/`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์แม่](../README.md)

Work Order (ใบสั่งงานซ่อม): เปิดงาน → มอบหมาย → ทำงาน → ขอปิด → Admin อนุมัติปิด พร้อมประวัติทุกขั้น

## โฟลเดอร์ย่อย

| โฟลเดอร์ | จำนวนไฟล์ | มีอะไร |
|---|---|---|
| [`dto/`](dto/README.md) | 1 | แบบฟอร์มข้อมูลของ Work Order: เปิดงาน แก้ไข มอบหมาย ปิดงาน ตัวกรอง |

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`work-order.mapper.ts`](work-order.mapper.ts.md) | แปลงแถว Work Order และประวัติในฐานข้อมูลเป็นรูปแบบที่หน้าเว็บใช้ |
| [`work-orders.controller.ts`](work-orders.controller.ts.md) | API Work Order: รายการ ผู้ที่มอบหมายได้ รายละเอียด เปิดงาน แก้ไข มอบหมาย เริ่มงาน ขอปิด อนุมัติ / ส่งกลับ ปิด ยกเลิก เปิดใหม่ |
| [`work-orders.module.ts`](work-orders.module.ts.md) | ทะเบียนโมดูล Work Order |
| [`work-orders.service.ts`](work-orders.service.ts.md) | กฎของ Work Order: ลำดับสถานะที่เปลี่ยนได้, ใครทำขั้นไหนได้ (ผู้รับมอบหมาย / ผู้เปิด / Admin), ออกเลขที่ WO-ปี-ลำดับ, บันทึกประวัติทุกขั้น และเขียน event ลง outbox |
