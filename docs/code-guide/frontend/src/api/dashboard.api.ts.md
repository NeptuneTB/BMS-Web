# `frontend/src/api/dashboard.api.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/api/`](README.md) · ไฟล์จริง: [`frontend/src/api/dashboard.api.ts`](../../../../../frontend/src/api/dashboard.api.ts) · 13 บรรทัด

## ไฟล์นี้ทำอะไร

เรียก API ตัวเลข Dashboard

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/types/dashboard.ts`](../types/dashboard.ts.md) — `DashboardSummary`
- [`frontend/src/config/env.ts`](../config/env.ts.md) — `env`
- [`frontend/src/api/mock.ts`](mock.ts.md) — `realBackendOnly`
- [`frontend/src/api/client.ts`](client.ts.md) — `get`
- [`frontend/src/api/status-codes.ts`](status-codes.ts.md) — `withThaiStatus`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/pages/dashboard/index.tsx`](../pages/dashboard/index.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `getDashboard`

ฟังก์ชัน · export · [บรรทัด 8](../../../../../frontend/src/api/dashboard.api.ts#L8)

```ts
export async function getDashboard(): Promise<DashboardSummary>
```

ตัวเลข Dashboard
