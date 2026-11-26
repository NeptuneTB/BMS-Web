# `backend/src/modules/inspection-occurrences/dto/`

[หน้ารวม](../../../../../README.md) · [โฟลเดอร์แม่](../README.md)

แบบฟอร์มข้อมูลของ Request: สร้าง แก้ไขแต่ละส่วน ตัวกรอง และคำขอเลื่อน/ข้ามรอบ

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`create-record.dto.ts`](create-record.dto.ts.md) | แบบฟอร์มเพิ่ม Request: วันที่ อุปกรณ์ Service ตำแหน่ง รายละเอียด เวลายืนยันอัตโนมัติ และรอบตรวจซ้ำ |
| [`record-filter.dto.ts`](record-filter.dto.ts.md) | ตัวกรองรายการ All Requests |
| [`schedule-change.dto.ts`](schedule-change.dto.ts.md) | แบบฟอร์มขอเลื่อน / ข้ามรอบ, การอนุมัติ / ปฏิเสธ และตัวกรองรายการคำขอ |
| [`update-record.dto.ts`](update-record.dto.ts.md) | แบบฟอร์มแก้ไขแต่ละส่วนของ Request (Request, Inspection, ผู้ลงนาม), Duplicate และส่งงานกลับแก้ไข |
