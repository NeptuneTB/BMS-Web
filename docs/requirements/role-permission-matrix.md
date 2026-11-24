# Role / Permission Matrix

บทบาทมี 4 แบบ (ADR-0002) — ฝั่งหน้าเว็บอยู่ที่ `frontend/src/hooks/usePermission.ts` (ซ่อน/แสดงปุ่ม) ฝั่ง backend ที่ `backend/src/common/permissions/permissions.ts` (ตัดสินจริง)

| สิทธิ์ | Super Admin | Admin | Technician | Viewer |
|---|:---:|:---:|:---:|:---:|
| ดูรายการอุปกรณ์ / Request / ปฏิทิน | ✓ | ✓ | ✓ | ✓ |
| แก้ไขข้อมูล Request / แบบฟอร์มตรวจ / ลายเซ็น / ไฟล์แนบ (`canEdit`) | ✓ | ✓ | ✓ | — |
| ส่งงานเป็น รอการยืนยัน (เมนู "ส่งงาน") | — ¹ | — ¹ | ✓ | — |
| ยืนยัน / ส่งกลับ งานที่ รอการยืนยัน, ตั้ง เสร็จสิ้น (`canApprove`) | ✓ | ✓ | — | — |
| ลบ Request (`canDelete`) | ✓ | ✓ | — | — |
| My Request — แจ้งงาน / ดูงานที่ตัวเองแจ้ง (`canMyRequest`) | ✓ | ✓ | — | — |
| เห็นแจ้งเตือนรายการ รอการยืนยัน | ✓ | ✓ | — | — |
| จัดการบัญชี Technician / Viewer (`canManageStaff`) | ✓ | ✓ | — | — |
| จัดการบัญชี Admin / Super Admin (`canManageAdmins`) | ✓ | — | — | — |

หมายเหตุ:
- ¹ Admin / Super Admin ไม่ต้องส่งงาน — ปิดงานเป็น เสร็จสิ้น ได้ทันที (Mark as Completed)
- Viewer = ดูข้อมูลอย่างเดียว ไม่มีเมนู My Request (ตัดสินแล้ว)
- ระหว่างพัฒนา (`VITE_AUTH_ENABLED=false`) หน้าเว็บแสดงทุกปุ่ม — ทดสอบสิทธิ์จริงต้องตั้ง `true`
- Data scope (ใครเห็นงานของใคร) ยังไม่ได้กำหนด
