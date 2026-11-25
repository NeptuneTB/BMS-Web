# Role / Permission Matrix

บทบาทมี 4 แบบ (ADR-0002) — **สิทธิ์ของแต่ละบทบาทตั้งได้** ที่หน้า ตั้งค่า > สิทธิ์ตามบทบาท (Super Admin) เก็บในตาราง `role_permissions`

- รายการสิทธิ์ + ค่าตั้งต้น: `backend/src/common/permissions/permissions.ts` (ใส่ลงตารางตอน migration) — backend ตรวจด้วย `@RequirePermissions(...)` (ตัดสินจริง)
- หน้าเว็บ: `frontend/src/hooks/usePermission.ts` ใช้สิทธิ์ที่มากับบัญชี (`/auth/me`) ซ่อน/แสดงเมนูและปุ่ม
- แก้สิทธิ์แล้วมีผลภายใน 30 วินาที (API cache) โดยไม่ต้องล็อกอินใหม่

## ค่าตั้งต้น

| สิทธิ์ (รหัส) | Super Admin | Admin | Technician | Viewer |
|---|:---:|:---:|:---:|:---:|
| ดูอุปกรณ์ / Request / ปฏิทิน / Work Order (ไม่ใช่สิทธิ์ที่ตั้งได้ — ทุกบทบาทที่ล็อกอิน) | ✓ | ✓ | ✓ | ✓ |
| แก้ไข Request / แบบฟอร์มตรวจ / ลายเซ็น / ไฟล์แนบ / Model-S/N-ตำแหน่ง (`records.edit`) | ✓ | ✓ | ✓ | — |
| ส่งงานเป็น รอการยืนยัน (`records.submit`) | — ¹ | — ¹ | ✓ | — |
| ยืนยัน / ส่งกลับงาน, ตั้ง เสร็จสิ้น / ข้ามรอบ, เปลี่ยนวันที่ของรอบโดยตรง (`records.approve`) | ✓ | ✓ | — | — |
| ลบ Request (`records.delete`) | ✓ | ✓ | — | — |
| My Request — แจ้งงาน (`records.myRequest`) | ✓ | ✓ | — | — |
| ขอเลื่อน / ข้ามรอบ (`schedule.request`) | — ² | — ² | ✓ | — |
| อนุมัติ / ปฏิเสธ คำขอเลื่อน / ข้ามรอบ (`schedule.review`) | ✓ | ✓ | — | — |
| เปิด Work Order (`workOrders.create`) | ✓ | ✓ | ✓ | — |
| ทำงานตาม Work Order ที่ได้รับมอบหมาย — เริ่ม / พัก / ขอปิด / แนบไฟล์ (`workOrders.work`) | ✓ | ✓ | ✓ | — |
| แก้ไข / มอบหมาย / ยกเลิก / อนุมัติปิด Work Order (`workOrders.manage`) | ✓ | ✓ | — | — |
| ดู Dashboard (`dashboard.view`) | ✓ | ✓ | ✓ | ✓ |
| ออกรายงาน PDF / Excel (`reports.export`) | ✓ | ✓ | ✓ | ✓ |
| จัดการบัญชี Technician / Viewer (`users.manageStaff`) | ✓ | ✓ | — | — |
| จัดการบัญชี Admin / Super Admin (`users.manageAdmins`) 🔒 | ✓ | — | — | — |
| ตั้งกฎแจ้งเตือน (`settings.notifications`) | ✓ | ✓ | — | — |
| ตั้งสิทธิ์ตามบทบาท (`settings.roles`) 🔒 | ✓ | — | — | — |

หมายเหตุ:
- 🔒 = ล็อกไว้ เปลี่ยนไม่ได้ (กันล็อกตัวเองออกจากระบบ)
- ¹ Admin / Super Admin ไม่ต้องส่งงาน — ปิดงานเป็น เสร็จสิ้น ได้ทันที (Mark as Completed)
- ² ผู้มีสิทธิ์ `schedule.review` เลื่อน / ข้ามรอบได้ทันที (ระบบบันทึกเป็นคำขอที่อนุมัติแล้ว)
- Viewer = ดูข้อมูลอย่างเดียว ไม่มีเมนู My Request (ตัดสินแล้ว)
- งานที่ เสร็จสิ้น / ข้ามรอบ แล้ว เปลี่ยนสถานะกลับได้เฉพาะ `records.approve` — ช่างยังเปิดดูและแก้เนื้อหาได้
- Work Order: นอกจากสิทธิ์แล้ว การเริ่ม / พัก / ขอปิด ต้องเป็นผู้รับมอบหมาย (หรือ `workOrders.manage`); แนบไฟล์ / บันทึกความคืบหน้าได้ทั้งผู้รับมอบหมาย ผู้เปิดงาน และ `workOrders.manage`
- ข้อมูลจำลอง (`VITE_USE_MOCK=true`) ใช้ค่าตั้งต้นในตารางนี้ (`frontend/src/types/permission.ts`), `VITE_AUTH_ENABLED=false` แสดงทุกปุ่ม
- Data scope (ใครเห็นงานของใคร) ยังไม่ได้กำหนด — ทุกบทบาทเห็นข้อมูลทั้งหมด
