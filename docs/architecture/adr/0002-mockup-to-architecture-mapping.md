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
- Frontend: หน้าเว็บตาม mockup ใช้ต่อได้ — endpoint ใน `accounts.api` / `devices.api` ชี้ไป `/users` / `/equipment` แล้ว ส่วน role `admin`(level) / `tech` / `user` ฝั่งหน้าเว็บจะเปลี่ยนตอนต่อ backend จริง
- สิทธิ์ของแต่ละบทบาทรายละเอียดอยู่ใน `docs/requirements/role-permission-matrix.md` (ยังต้องเขียน)
