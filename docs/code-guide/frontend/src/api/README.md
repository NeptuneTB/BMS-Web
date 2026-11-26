# `frontend/src/api/`

[หน้ารวม](../../../README.md) · [โฟลเดอร์แม่](../README.md)

ฟังก์ชันเรียก backend — หนึ่งไฟล์ต่อหนึ่งโมดูลของ backend (ตอน VITE_USE_MOCK=true จะเรียกข้อมูลจำลองแทน)

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`attachments.api.ts`](attachments.api.ts.md) | เรียก API ไฟล์แนบของ Request: รายการ อัปโหลด (ย่อรูปก่อนส่ง) ดาวน์โหลด ลบ และสร้าง URL เปิดไฟล์ |
| [`auth.api.ts`](auth.api.ts.md) | เรียก API เข้าสู่ระบบ / ออกจากระบบ / ดูบัญชีที่ล็อกอินอยู่ |
| [`client-config.api.ts`](client-config.api.ts.md) | โหลดค่าตั้งจาก backend (ความยาวรหัสผ่าน ชนิด/ขนาดไฟล์) พร้อมค่าเริ่มต้นระหว่างรอโหลด |
| [`client.ts`](client.ts.md) | ตัวกลางเรียก backend: ต่อ URL, ส่ง cookie, แปลง error เป็น HttpError และฟังก์ชัน get / post / patch / del / upload |
| [`dashboard.api.ts`](dashboard.api.ts.md) | เรียก API ตัวเลข Dashboard |
| [`equipment.api.ts`](equipment.api.ts.md) | เรียก API อุปกรณ์: หมวด รายการ รายละเอียด แก้ไข ตัวเลือก Service และโครงฟอร์มตรวจ |
| [`inspections.api.ts`](inspections.api.ts.md) | เรียก API ของ Request: รายการ รายละเอียด เพิ่ม แก้ เปลี่ยนสถานะ ส่งงาน / ยืนยัน Duplicate ลบ ปฏิทิน งานที่กำลังจะมาถึง และคำขอเลื่อน/ข้ามรอบ — แปลงสถานะเป็นภาษาไทย |
| [`mock.ts`](mock.ts.md) | สวิตช์ข้อมูลจำลอง: โหลด backend จำลองเฉพาะเมื่อ VITE_USE_MOCK=true และบอกว่าฟีเจอร์ไหนใช้ได้เฉพาะ backend จริง |
| [`notifications.api.ts`](notifications.api.ts.md) | เรียก API กระดิ่งแจ้งเตือน: รายการ / อ่านแล้ว / อ่านทั้งหมด |
| [`profile.api.ts`](profile.api.ts.md) | เรียก API My Account: โปรไฟล์ แก้โปรไฟล์ รูปโปรไฟล์ เปลี่ยนรหัสผ่าน |
| [`query-keys.ts`](query-keys.ts.md) | ชื่อกลางของข้อมูลที่ TanStack Query เก็บไว้ (ใช้สั่งโหลดใหม่หลังแก้ข้อมูล) |
| [`reports.api.ts`](reports.api.ts.md) | ดาวน์โหลดรายงาน PDF / Excel จาก backend |
| [`settings.api.ts`](settings.api.ts.md) | เรียก API หน้า Settings: กฎแจ้งเตือน และสิทธิ์ตามบทบาท |
| [`status-codes.ts`](status-codes.ts.md) | แปลงสถานะ / ความเร่งด่วนระหว่างรหัสของ backend (เช่น PENDING) กับข้อความไทยที่แสดงบนเว็บ |
| [`users.api.ts`](users.api.ts.md) | เรียก API จัดการบัญชี: รายการ ดู เพิ่ม แก้ ระงับ / เปิดใช้ รีเซ็ตรหัสผ่าน ลบ |
| [`work-orders.api.ts`](work-orders.api.ts.md) | เรียก API Work Order: รายการ รายละเอียด เปิดงาน แก้ไข มอบหมาย เปลี่ยนสถานะ ไฟล์แนบ — แปลงสถานะเป็นภาษาไทย |
