# `backend/src/modules/inspection-occurrences/`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์แม่](../README.md)

## โฟลเดอร์ย่อย

| โฟลเดอร์ | จำนวนไฟล์ |
|---|---|
| [`dto/`](dto/README.md) | 6 |
| [`entities/`](entities/README.md) | 2 |
| [`tests/`](tests/README.md) | 1 |

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`calendar.controller.ts`](calendar.controller.ts.md) | ประตูรับคำขอของปฏิทิน (/calendar): งานรายเดือน/รายวัน |
| [`calendar.service.ts`](calendar.service.ts.md) | ตัวทำงานของปฏิทิน (รวมงานตามวัน) |
| [`inspection-occurrences.controller.ts`](inspection-occurrences.controller.ts.md) | ประตูรับคำขอจากหน้าเว็บของ "รอบตรวจ / Request / ปฏิทิน" |
| [`inspection-occurrences.module.ts`](inspection-occurrences.module.ts.md) | ประกอบร่างโมดูล "รอบตรวจ / Request / ปฏิทิน" |
| [`inspection-occurrences.repository.ts`](inspection-occurrences.repository.ts.md) | ตัวติดต่อฐานข้อมูลของ "รอบตรวจ / Request / ปฏิทิน" |
| [`inspection-occurrences.service.ts`](inspection-occurrences.service.ts.md) | ตัวทำงานหลักของ "รอบตรวจ / Request / ปฏิทิน" |
| [`my-requests.controller.ts`](my-requests.controller.ts.md) | ประตูรับคำขอของ My Request (/my-requests): ดูและแจ้งงานของตัวเอง |
| [`records.controller.ts`](records.controller.ts.md) | ประตูรับคำขอของ Request (/records): สร้าง ดู แก้ คัดลอก ลบ งานตรวจตาม mockup |
| [`records.repository.ts`](records.repository.ts.md) | ตัวติดต่อฐานข้อมูลของ Request |
| [`records.service.ts`](records.service.ts.md) | ตัวทำงานของ Request ตาม mockup (สร้าง แก้ คัดลอก เปลี่ยนสถานะ) |
