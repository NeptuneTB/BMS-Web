# ADR-0002: การ map โครงจาก mockup เข้ากับ architecture

| mockup (โมดูลเดิม) | architecture |
|---|---|
| `accounts` | users (+ roles-permissions) |
| `devices` | equipment (+ equipment-catalog) |
| `records` | inspection-occurrences + results (แบบฟอร์มของ mockup) |
| `calendar` | มุมมองปฏิทินของ inspection-occurrences |
| Role admin(L1/L2) / tech / user | Super Admin / Admin / Technician / (viewer) — ต้องยืนยัน |

TODO: ตัดสินใจว่าจะรวมโมดูลเดิมเข้าโมดูลใหม่หรือคงไว้
