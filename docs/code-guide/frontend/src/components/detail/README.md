# `frontend/src/components/detail/`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์แม่](../README.md)

แผงรายละเอียดด้านขวาของ Request: หัวแผง, ส่วนต่าง ๆ, ไฟล์แนบ, เมนู More, กล่องขอเลื่อน/ข้ามรอบ

## โฟลเดอร์ย่อย

| โฟลเดอร์ | จำนวนไฟล์ | มีอะไร |
|---|---|---|
| [`report/`](report/README.md) | 5 | การ์ดรูปและเอกสารในส่วน Report: แสดง / เปิด / ดาวน์โหลด / ลบ และป๊อปอัพดูรูป |
| [`sections/`](sections/README.md) | 4 | แต่ละส่วนในแผงรายละเอียด: Request, Inspection (ฟอร์มไฟฟ้า), Service Person / Customer, Report |

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`AttachmentsSection.tsx`](AttachmentsSection.tsx.md) | ส่วนไฟล์แนบ: แสดงรูปและเอกสาร, ปุ่ม + Image / + File (ตรวจชนิด/ขนาดก่อนส่ง), Download all, ลบ — ใช้ทั้ง Request และ Work Order |
| [`DetailHeader.tsx`](DetailHeader.tsx.md) | หัวแผงรายละเอียด: วันที่, ปุ่มปฏิทินของอุปกรณ์, ปุ่ม Duplicate และ More |
| [`DetailPanel.tsx`](DetailPanel.tsx.md) | แผงรายละเอียดของ Request: โหลดอุปกรณ์และรายการ แล้วแสดงส่วน Request → Inspection → Service Person → Customer → Report และบันทึกเมื่อแก้ |
| [`DuplicateDialog.tsx`](DuplicateDialog.tsx.md) | กล่องเลือกวันใหม่สำหรับ Duplicate รายการ |
| [`KvRow.tsx`](KvRow.tsx.md) | แถวหัวข้อ : ค่า ในตารางรายละเอียด |
| [`MoreMenu.tsx`](MoreMenu.tsx.md) | เมนู More ของ Request: Print, Export, ส่งงาน, ยืนยัน / ส่งกลับ, Mark as Completed, ขอเลื่อน / ข้ามรอบ, เปิด Work Order, Delete — แสดงตามสิทธิ์ |
| [`ScheduleChangeDialog.tsx`](ScheduleChangeDialog.tsx.md) | กล่องขอเลื่อนรอบ (วันใหม่ + เหตุผล) หรือขอข้ามรอบ (เหตุผล) |
| [`SectionHeader.tsx`](SectionHeader.tsx.md) | หัวของแต่ละส่วน พร้อมปุ่ม Edit / Save / Cancel |
| [`SlidePanel.tsx`](SlidePanel.tsx.md) | แผงสไลด์จากด้านขวา (ใช้ร่วมกัน: รายละเอียด, เพิ่ม Request, จัดการบัญชี, Work Order) ปิดด้วยปุ่ม X หรือ Esc |
