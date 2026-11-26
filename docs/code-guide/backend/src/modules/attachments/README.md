# `backend/src/modules/attachments/`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์แม่](../README.md)

ไฟล์แนบของ Request และ Work Order: อัปโหลด (ตรวจชนิด/ขนาด) ดาวน์โหลด ลบ — ข้อมูลไฟล์อยู่ในฐานข้อมูล ตัวไฟล์อยู่บน NAS

## โฟลเดอร์ย่อย

| โฟลเดอร์ | จำนวนไฟล์ | มีอะไร |
|---|---|---|
| [`entities/`](entities/README.md) | 1 | รูปแบบข้อมูลไฟล์แนบที่ส่งให้หน้าเว็บ |

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`attachments.controller.ts`](attachments.controller.ts.md) | API ไฟล์แนบ: รายการ / อัปโหลด / เปิดดู-ดาวน์โหลด / ลบ — ทั้งของ Request และ Work Order |
| [`attachments.module.ts`](attachments.module.ts.md) | ทะเบียนโมดูลไฟล์แนบ |
| [`attachments.repository.ts`](attachments.repository.ts.md) | อ่าน / เขียนข้อมูลไฟล์แนบในฐานข้อมูล (ตัวไฟล์อยู่บน NAS) |
| [`attachments.service.ts`](attachments.service.ts.md) | กฎของไฟล์แนบ: ตรวจสิทธิ์ ตรวจชนิด/ขนาด/เนื้อไฟล์ จัดชื่อไฟล์ภาษาไทย เก็บไฟล์บน NAS แล้วบันทึกข้อมูล และลบทั้งสองที่ |
