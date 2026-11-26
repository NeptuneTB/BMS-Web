# `backend/src/modules/auth/`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์แม่](../README.md)

เข้าสู่ระบบ / ออกจากระบบ / ดูว่าใครล็อกอินอยู่ — ใช้ cookie แบบ HttpOnly และล็อกบัญชีเมื่อใส่รหัสผิดหลายครั้ง

## โฟลเดอร์ย่อย

| โฟลเดอร์ | จำนวนไฟล์ | มีอะไร |
|---|---|---|
| [`dto/`](dto/README.md) | 1 | แบบฟอร์มข้อมูลที่หน้าเว็บส่งมาตอนล็อกอิน |

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`auth.controller.ts`](auth.controller.ts.md) | API เข้าสู่ระบบ / ออกจากระบบ / ดูบัญชีที่ล็อกอินอยู่ |
| [`auth.module.ts`](auth.module.ts.md) | ทะเบียนโมดูลเข้าสู่ระบบ |
| [`auth.service.ts`](auth.service.ts.md) | ตรวจ username / รหัสผ่าน, นับครั้งที่ใส่ผิดและล็อกบัญชีชั่วคราว, ออก token และบันทึกการล็อกอิน |
| [`session.service.ts`](session.service.ts.md) | ออก / ลบ cookie ล็อกอิน (HttpOnly — JavaScript อ่านไม่ได้, SameSite — กันเว็บอื่นส่งคำขอแทน) |
