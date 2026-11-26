# `backend/src/modules/reports/renderers/`

[หน้ารวม](../../../../../README.md) · [โฟลเดอร์แม่](../README.md)

ตัวแปลงรายงานกลางเป็นไฟล์ PDF (pdfkit) และ Excel (exceljs)

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`pdf.renderer.ts`](pdf.renderer.ts.md) | แปลงรายงานเป็น PDF (A4 แนวนอน, ฟอนต์ไทย Sarabun): หัวรายงาน สรุป ตารางแต่ละหัวข้อ (หัวตารางซ้ำทุกหน้า) และเลขหน้า |
| [`xlsx.renderer.ts`](xlsx.renderer.ts.md) | แปลงรายงานเป็น Excel: sheet สรุป + หนึ่ง sheet ต่อหัวข้อ (ตรึงหัวตาราง + ตัวกรอง) |
