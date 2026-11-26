# `frontend/src/api/mock.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/api/`](README.md) · ไฟล์จริง: [`frontend/src/api/mock.ts`](../../../../../frontend/src/api/mock.ts) · 13 บรรทัด

## ไฟล์นี้ทำอะไร

สวิตช์ข้อมูลจำลอง: โหลด backend จำลองเฉพาะเมื่อ VITE_USE_MOCK=true และบอกว่าฟีเจอร์ไหนใช้ได้เฉพาะ backend จริง

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/mocks/handlers.ts`](../mocks/handlers.ts.md) — `(โหลดเมื่อใช้)`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/api/attachments.api.ts`](attachments.api.ts.md)
- [`frontend/src/api/auth.api.ts`](auth.api.ts.md)
- [`frontend/src/api/dashboard.api.ts`](dashboard.api.ts.md)
- [`frontend/src/api/equipment.api.ts`](equipment.api.ts.md)
- [`frontend/src/api/inspections.api.ts`](inspections.api.ts.md)
- [`frontend/src/api/notifications.api.ts`](notifications.api.ts.md)
- [`frontend/src/api/profile.api.ts`](profile.api.ts.md)
- [`frontend/src/api/reports.api.ts`](reports.api.ts.md)
- [`frontend/src/api/settings.api.ts`](settings.api.ts.md)
- [`frontend/src/api/users.api.ts`](users.api.ts.md)
- [`frontend/src/api/work-orders.api.ts`](work-orders.api.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `mock`

ฟังก์ชัน · export · [บรรทัด 5](../../../../../frontend/src/api/mock.ts#L5)

```ts
export const mock = () =>
```

โหลด API จำลอง (src/mocks) — ใช้เฉพาะตอน VITE_USE_MOCK=true
build ด้วย VITE_USE_MOCK=false ค่านี้เป็นค่าคงที่ตอน build → ตัดโค้ดข้อมูลจำลอง (รวมบัญชีทดสอบ) ออกจากไฟล์ที่ deploy ทั้งหมด

### `realBackendOnly`

ฟังก์ชัน · export · [บรรทัด 11](../../../../../frontend/src/api/mock.ts#L11)

```ts
export const realBackendOnly = <T>(): Promise<T> =>
```

ฟีเจอร์ที่ไม่มีในข้อมูลจำลอง (Work Order / Dashboard / รายงาน / คำขอเลื่อน-ข้ามรอบ / Settings)
