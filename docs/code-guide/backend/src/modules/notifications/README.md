# `backend/src/modules/notifications/`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์แม่](../README.md)

กระดิ่งแจ้งเตือน: รายการแจ้งเตือนของผู้ใช้ และกฎแจ้งเตือนที่ Admin ตั้งได้ (Worker เป็นผู้สร้างแจ้งเตือน)

## โฟลเดอร์ย่อย

| โฟลเดอร์ | จำนวนไฟล์ | มีอะไร |
|---|---|---|
| [`dto/`](dto/README.md) | 1 | แบบฟอร์มข้อมูลตอนแก้กฎแจ้งเตือน |

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`notification-generator.service.ts`](notification-generator.service.ts.md) | สร้างแจ้งเตือนในกระดิ่งตามกฎ (ทำงานใน Worker): จาก event (เช่น งานรอยืนยัน, Work Order ใหม่) และจากการสแกนตามเวลา (ใกล้ถึงกำหนด / เลยกำหนด) — กันแจ้งซ้ำด้วย dedupe key |
| [`notification-rules.meta.ts`](notification-rules.meta.ts.md) | คำอธิบายของกฎแจ้งเตือนแต่ละชนิดที่แสดงในหน้า Settings และบอกว่ากฎไหนตั้งค่าอะไรได้ |
| [`notification-rules.service.ts`](notification-rules.service.ts.md) | อ่าน / แก้กฎแจ้งเตือน (หนึ่งแถวต่อชนิด) |
| [`notifications.controller.ts`](notifications.controller.ts.md) | API กระดิ่ง: รายการแจ้งเตือน + จำนวนที่ยังไม่อ่าน, อ่านแล้ว / อ่านทั้งหมด, และ API กฎแจ้งเตือน (Settings) |
| [`notifications.module.ts`](notifications.module.ts.md) | ทะเบียนโมดูลแจ้งเตือน |
| [`notifications.service.ts`](notifications.service.ts.md) | อ่านแจ้งเตือนของผู้ใช้ และทำเครื่องหมายว่าอ่านแล้ว |
