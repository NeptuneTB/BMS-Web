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

- ตอนเขียน backend จะไม่ทำโมดูล `accounts` / `devices` / `records` / `calendar` แยก — ใช้โมดูลตาม architecture แทน
- หน้าเว็บตาม mockup ใช้ต่อได้ แต่ต้องย้ายไปเรียก API ของโมดูลตาม architecture
- สิทธิ์ของแต่ละบทบาทรายละเอียดอยู่ใน `docs/requirements/role-permission-matrix.md` (ยังต้องเขียน)
