# `frontend/src/components/detail/`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์แม่](../README.md)

## โฟลเดอร์ย่อย

| โฟลเดอร์ | จำนวนไฟล์ |
|---|---|
| [`report/`](report/README.md) | 5 |
| [`sections/`](sections/README.md) | 4 |

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`DetailHeader.tsx`](DetailHeader.tsx.md) | หัวแผงรายละเอียด: วันที่ของงาน + ปุ่มเปิดปฏิทินอุปกรณ์ + ปุ่ม Duplicate + เมนู More |
| [`DetailPanel.tsx`](DetailPanel.tsx.md) | แผงรายละเอียดที่เลื่อนออกมาด้านขวาเมื่อกดอุปกรณ์หรือ Request |
| [`DuplicateDialog.tsx`](DuplicateDialog.tsx.md) | หน้าต่างคัดลอกงาน: เลือกวันที่ใหม่ แล้วสร้างงานใหม่ที่มีหัวข้อ Request เดิม (ส่วนข้อมูลช่างและลายเซ็นเว้นว่างให้กรอกใหม่) |
| [`KvRow.tsx`](KvRow.tsx.md) | แถวตาราง "ชื่อหัวข้อ (ช่องซ้ายสีเทา) : ค่า (ช่องขวาสีขาว)" ใช้ซ้ำทั่วแผงรายละเอียดและแผงจัดการบัญชี |
| [`MoreMenu.tsx`](MoreMenu.tsx.md) | ปุ่ม More ในหัวแผง: Print, Export (.json), ส่งงาน (ช่าง), ยืนยันงาน / ส่งกลับแก้ไข (Admin), Mark as Completed (Admin), Delete (มีหน้าต่างยืนยัน) |
| [`SectionHeader.tsx`](SectionHeader.tsx.md) | หัวข้อของแต่ละส่วนในแผง พร้อมปุ่ม Edit (ก่อนแก้) หรือ Cancel / Save (ระหว่างแก้) |
| [`SlidePanel.tsx`](SlidePanel.tsx.md) | กรอบแผงที่เลื่อนออกมาจากด้านขวา (มีหัวแผง ปุ่มปิด และเนื้อหา) ใช้ร่วมกันทั้งแผงรายละเอียด ฟอร์มเพิ่ม Request และแผงจัดการบัญชี |
