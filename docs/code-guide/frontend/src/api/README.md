# `frontend/src/api/`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์แม่](../README.md)

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`attachments.api.ts`](attachments.api.ts.md) | ฟังก์ชันเรื่องไฟล์แนบ (รูป/เอกสาร) ของ Request |
| [`audit-logs.api.ts`](audit-logs.api.ts.md) | ฟังก์ชันดูบันทึกการใช้งาน (ใครทำอะไรเมื่อไร) |
| [`auth.api.ts`](auth.api.ts.md) | ฟังก์ชันเรื่องเข้าสู่ระบบ 3 ตัว: login (เข้าสู่ระบบ), logout (ออกจากระบบ), me (ถามว่าใครล็อกอินอยู่) ถูกเรียกจาก context/AuthContext.tsx เท่านั้น ตอนนี้ตอบจาก backend ปลอม (mocks/handlers.ts) |
| [`client.ts`](client.ts.md) | ตัวส่งคำขอไปหา backend กลาง |
| [`dashboard.api.ts`](dashboard.api.ts.md) | ฟังก์ชันดึงตัวเลขสำหรับหน้า Dashboard |
| [`equipment.api.ts`](equipment.api.ts.md) | ฟังก์ชันเรื่องอุปกรณ์ |
| [`inspection-templates.api.ts`](inspection-templates.api.ts.md) | ฟังก์ชันเรื่องแม่แบบ Checklist |
| [`inspections.api.ts`](inspections.api.ts.md) | ฟังก์ชันเรื่องงานตรวจทั้งหมด แบ่ง 4 กลุ่ม: Request / My Request / ปฏิทิน / รอบตรวจ (ยังไม่ทำ) ตรงกับโมดูล inspection-occurrences ของ backend รูปแบบเดียวกับ auth.api.ts |
| [`maintenance-plans.api.ts`](maintenance-plans.api.ts.md) | ฟังก์ชันเรื่องแผนบำรุงรักษา (อุปกรณ์ไหนตรวจทุกกี่วัน/เดือน) |
| [`notifications.api.ts`](notifications.api.ts.md) | ฟังก์ชันดึงรายการแจ้งเตือนสำหรับกระดิ่งด้านบน |
| [`profile.api.ts`](profile.api.ts.md) | ฟังก์ชันของหน้า My Account (ข้อมูลของตัวเอง) |
| [`query-keys.ts`](query-keys.ts.md) | ชื่อเรียกกลางของข้อมูลแต่ละชุด ใช้กับ TanStack Query เวลาโหลดข้อมูล ระบบจะจำไว้ภายใต้ชื่อนี้ หลังแก้ไขข้อมูลก็สั่ง "โหลดใหม่เฉพาะชื่อนี้" ได้ (invalidate) |
| [`reports.api.ts`](reports.api.ts.md) | ฟังก์ชันเรื่องรายงานและการส่งออกเป็นไฟล์ |
| [`seed.api.ts`](seed.api.ts.md) | ฟังก์ชันล้างข้อมูลกลับเป็นค่าเริ่มต้น |
| [`settings.api.ts`](settings.api.ts.md) | ฟังก์ชันเรื่องค่าตั้งระบบและบทบาท/สิทธิ์ |
| [`users.api.ts`](users.api.ts.md) | ฟังก์ชันจัดการบัญชีผู้ใช้ (ใช้ในหน้าจัดการบัญชี) |
| [`work-orders.api.ts`](work-orders.api.ts.md) | ฟังก์ชันเรื่องงานซ่อม (Work Order) |
