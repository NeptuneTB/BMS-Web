# `backend/src/modules/`

[หน้ารวม](../../../README.md) · [โฟลเดอร์แม่](../README.md)

โมดูลธุรกิจ — หนึ่งโฟลเดอร์ต่อหนึ่งเรื่อง แต่ละโมดูลแบ่งเป็น controller (รับคำขอ) → service (กฎธุรกิจ) → repository (อ่าน/เขียนฐานข้อมูล)

## โฟลเดอร์ย่อย

| โฟลเดอร์ | จำนวนไฟล์ | มีอะไร |
|---|---|---|
| [`attachments/`](attachments/README.md) | 5 | ไฟล์แนบของ Request และ Work Order: อัปโหลด (ตรวจชนิด/ขนาด) ดาวน์โหลด ลบ — ข้อมูลไฟล์อยู่ในฐานข้อมูล ตัวไฟล์อยู่บน NAS |
| [`audit-logs/`](audit-logs/README.md) | 3 | บันทึกการใช้งาน (ใครทำอะไร เมื่อไร) — โมดูลอื่นเรียกบันทึก |
| [`auth/`](auth/README.md) | 5 | เข้าสู่ระบบ / ออกจากระบบ / ดูว่าใครล็อกอินอยู่ — ใช้ cookie แบบ HttpOnly และล็อกบัญชีเมื่อใส่รหัสผิดหลายครั้ง |
| [`client-config/`](client-config/README.md) | 2 | ส่งค่าตั้งที่หน้าเว็บต้องรู้ (เช่น ความยาวรหัสผ่านขั้นต่ำ ชนิดไฟล์ที่อัปโหลดได้) จาก .env ของ backend |
| [`dashboard/`](dashboard/README.md) | 3 | ตัวเลขสรุปของหน้า Dashboard: งานค้าง ใกล้ถึงกำหนด เลยกำหนด รอยืนยัน และ Work Order |
| [`equipment/`](equipment/README.md) | 7 | อุปกรณ์ 17 ตัว (ล็อกตายตัว) — ดูรายการ / รายละเอียด และแก้ได้แค่ Model, S/N, ตำแหน่ง |
| [`health/`](health/README.md) | 3 | ตรวจสุขภาพระบบ (API / ฐานข้อมูล / Redis / ที่เก็บไฟล์) ที่ /api/v1/health — ใช้กับ Monitoring |
| [`inspection-occurrences/`](inspection-occurrences/README.md) | 18 | หัวใจของระบบ: Request / งานตรวจ, การเปลี่ยนสถานะและยืนยันงาน, รอบตรวจซ้ำ, คำขอเลื่อน/ข้ามรอบ, ปฏิทิน และ My Request |
| [`notifications/`](notifications/README.md) | 7 | กระดิ่งแจ้งเตือน: รายการแจ้งเตือนของผู้ใช้ และกฎแจ้งเตือนที่ Admin ตั้งได้ (Worker เป็นผู้สร้างแจ้งเตือน) |
| [`outbox/`](outbox/README.md) | 3 | Outbox: บันทึก event พร้อมกับข้อมูลธุรกิจใน transaction เดียว แล้ว Worker นำไปทำต่อ (แจ้งเตือน / สร้างรอบถัดไป) — ไม่มีงานตกหล่นแม้ Redis ล่มชั่วคราว |
| [`reports/`](reports/README.md) | 7 | ออกรายงานเป็น PDF และ Excel: สรุปงานประจำเดือน และประวัติบำรุงรักษาของอุปกรณ์ |
| [`roles-permissions/`](roles-permissions/README.md) | 4 | สิทธิ์ตามบทบาท: อ่านจากตาราง role_permissions (มี cache) และหน้า Settings ให้ Super Admin แก้ |
| [`users/`](users/README.md) | 10 | บัญชีผู้ใช้: จัดการบัญชี (เพิ่ม / แก้ / ระงับ / รีเซ็ตรหัสผ่าน / ลบ) และ My Account (แก้โปรไฟล์ / เปลี่ยนรหัสผ่าน / รูปโปรไฟล์) |
| [`work-orders/`](work-orders/README.md) | 5 | Work Order (ใบสั่งงานซ่อม): เปิดงาน → มอบหมาย → ทำงาน → ขอปิด → Admin อนุมัติปิด พร้อมประวัติทุกขั้น |
