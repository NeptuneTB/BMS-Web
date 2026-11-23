# ADR-0002: การ map โครงจาก mockup เข้ากับ architecture

**สถานะ:** ตัดสินแล้ว — รวมโมดูลตาม mockup เข้ากับโมดูลตาม architecture

| mockup (โมดูลเดิม) | รวมเข้า (architecture) |
|---|---|
| `accounts` | users (+ roles-permissions) |
| `devices` | equipment (+ equipment-catalog) |
| `records` | inspection-occurrences + results (แบบฟอร์มของ mockup) |
| `calendar` | มุมมองปฏิทินของ inspection-occurrences |

## บทบาทผู้ใช้

| mockup | architecture |
|---|---|
| admin L1 | Super Admin |
| admin L2 | Admin |
| tech | Technician |
| user | Viewer |

## ผลที่ตามมา

- Backend (ทำแล้ว): `accounts` → `users`, `devices` → `equipment`, `records` + `calendar` → อยู่ในโมดูล `inspection-occurrences`; enum `Role` เป็น SUPER_ADMIN / ADMIN / TECHNICIAN / VIEWER
- Frontend (ทำแล้ว): บทบาทเป็น SUPER_ADMIN / ADMIN / TECHNICIAN / VIEWER (ไม่มี level); api แยกไฟล์ตามโมดูล backend — `users.api`, `equipment.api`, `inspections.api` (รวม records / my-requests / calendar)
- สิทธิ์ของแต่ละบทบาทรายละเอียดอยู่ใน `docs/requirements/role-permission-matrix.md` (ยังต้องเขียน)
