# `backend/src/modules/reports/`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์แม่](../README.md)

ออกรายงานเป็น PDF และ Excel: สรุปงานประจำเดือน และประวัติบำรุงรักษาของอุปกรณ์

## โฟลเดอร์ย่อย

| โฟลเดอร์ | จำนวนไฟล์ | มีอะไร |
|---|---|---|
| [`renderers/`](renderers/README.md) | 2 | ตัวแปลงรายงานกลางเป็นไฟล์ PDF (pdfkit) และ Excel (exceljs) |

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`report.labels.ts`](report.labels.ts.md) | ข้อความไทยของสถานะ / ความเร่งด่วน / รอบตรวจ และรูปแบบวันที่ที่ใช้ในรายงาน (ชุดเดียวกับหน้าเว็บ) |
| [`report.types.ts`](report.types.ts.md) | โครงรายงานกลาง (หัวข้อ คอลัมน์ แถว) — สร้างครั้งเดียวแล้วแปลงเป็น PDF หรือ Excel |
| [`reports.controller.ts`](reports.controller.ts.md) | API ออกรายงาน: สรุปงานประจำเดือน และประวัติบำรุงรักษาของอุปกรณ์ (?format=pdf\|xlsx) |
| [`reports.module.ts`](reports.module.ts.md) | ทะเบียนโมดูลรายงาน |
| [`reports.service.ts`](reports.service.ts.md) | ดึงข้อมูลจากฐานข้อมูลแล้วจัดเป็นรายงาน: สรุปประจำเดือน (Request / Work Order / รายหมวด) และประวัติของอุปกรณ์ (Request / Work Order / คำขอเลื่อน-ข้ามรอบ) |
