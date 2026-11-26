# `frontend/src/hooks/`

[หน้ารวม](../../../README.md) · [โฟลเดอร์แม่](../README.md)

ตัวช่วยที่หลายหน้าใช้: สิทธิ์ (usePermission), ล็อกอิน (useAuth), ข้อความแจ้ง (toast), ปุ่ม Esc, ค่าตั้งจาก backend

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`useAuth.ts`](useAuth.ts.md) | useAuth() — อ่านบัญชีที่ล็อกอินอยู่ และ login / logout |
| [`useClientConfig.ts`](useClientConfig.ts.md) | useClientConfig() — ค่าตั้งจาก backend (ระหว่างโหลดใช้ค่าเริ่มต้น) |
| [`useEscape.ts`](useEscape.ts.md) | useEscape() — ปิดกล่องด้วยปุ่ม Esc (เฉพาะกล่องที่เปิดล่าสุด) |
| [`usePermission.ts`](usePermission.ts.md) | usePermission() — ตรวจสิทธิ์ของผู้ใช้ปัจจุบันเพื่อซ่อน / แสดงเมนูและปุ่ม (backend ตรวจซ้ำทุกครั้ง) |
| [`useToast.ts`](useToast.ts.md) | toast() — แสดงข้อความแจ้งชั่วคราว (หายเองใน 3 วินาที) และตัวอ่านรายการ toast |
