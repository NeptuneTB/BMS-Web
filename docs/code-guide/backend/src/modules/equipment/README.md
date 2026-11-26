# `backend/src/modules/equipment/`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์แม่](../README.md)

อุปกรณ์ 17 ตัว (ล็อกตายตัว) — ดูรายการ / รายละเอียด และแก้ได้แค่ Model, S/N, ตำแหน่ง

## โฟลเดอร์ย่อย

| โฟลเดอร์ | จำนวนไฟล์ | มีอะไร |
|---|---|---|
| [`dto/`](dto/README.md) | 1 | แบบฟอร์มข้อมูลตอนแก้ไขอุปกรณ์ |
| [`entities/`](entities/README.md) | 2 | ชนิดข้อมูลอุปกรณ์และแบบฟอร์มตรวจ (นำมาจาก @bms/shared) |

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`equipment.controller.ts`](equipment.controller.ts.md) | API อุปกรณ์: หมวด, รายการ, รายละเอียด, แก้ไข, ตัวเลือก Service และโครงฟอร์มตรวจ |
| [`equipment.module.ts`](equipment.module.ts.md) | ทะเบียนโมดูลอุปกรณ์ |
| [`equipment.repository.ts`](equipment.repository.ts.md) | อ่าน / แก้ข้อมูลอุปกรณ์ในฐานข้อมูล และแปลงเป็นรูปแบบที่หน้าเว็บใช้ |
| [`equipment.service.ts`](equipment.service.ts.md) | กฎของอุปกรณ์: รายการตายตัว 17 ตัว, แก้ได้แค่ Model / S/N / ตำแหน่ง และบันทึก audit log |
