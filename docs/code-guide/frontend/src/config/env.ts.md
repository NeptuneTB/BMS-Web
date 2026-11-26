# `frontend/src/config/env.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/config/`](README.md) · ไฟล์จริง: [`frontend/src/config/env.ts`](../../../../../frontend/src/config/env.ts) · 9 บรรทัด

## ไฟล์นี้ทำอะไร

อ่านค่าตั้งของหน้าเว็บจาก .env (VITE_*): path API, ใช้ข้อมูลจำลองหรือไม่ ฯลฯ

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/api/attachments.api.ts`](../api/attachments.api.ts.md)
- [`frontend/src/api/auth.api.ts`](../api/auth.api.ts.md)
- [`frontend/src/api/client-config.api.ts`](../api/client-config.api.ts.md)
- [`frontend/src/api/client.ts`](../api/client.ts.md)
- [`frontend/src/api/dashboard.api.ts`](../api/dashboard.api.ts.md)
- [`frontend/src/api/equipment.api.ts`](../api/equipment.api.ts.md)
- [`frontend/src/api/inspections.api.ts`](../api/inspections.api.ts.md)
- [`frontend/src/api/notifications.api.ts`](../api/notifications.api.ts.md)
- [`frontend/src/api/profile.api.ts`](../api/profile.api.ts.md)
- [`frontend/src/api/reports.api.ts`](../api/reports.api.ts.md)
- [`frontend/src/api/settings.api.ts`](../api/settings.api.ts.md)
- [`frontend/src/api/users.api.ts`](../api/users.api.ts.md)
- [`frontend/src/api/work-orders.api.ts`](../api/work-orders.api.ts.md)
- [`frontend/src/app/router/ProtectedRoute.tsx`](../app/router/ProtectedRoute.tsx.md)
- [`frontend/src/hooks/usePermission.ts`](../hooks/usePermission.ts.md)
- [`frontend/src/mocks/handlers.ts`](../mocks/handlers.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `env`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 2](../../../../../frontend/src/config/env.ts#L2)

```ts
export const env = {
```

ค่าตั้งระบบฝั่งหน้าเว็บ อ่านจาก .env (VITE_*) — ห้ามใส่ secret
