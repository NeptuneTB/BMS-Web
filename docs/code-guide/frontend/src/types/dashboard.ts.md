# `frontend/src/types/dashboard.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/types/`](README.md) · ไฟล์จริง: [`frontend/src/types/dashboard.ts`](../../../../../frontend/src/types/dashboard.ts) · 36 บรรทัด

## ไฟล์นี้ทำอะไร

ชนิดข้อมูลตัวเลข Dashboard

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/types/device.ts`](device.ts.md) — `DeviceCategory`, `Device`
- [`frontend/src/types/record.ts`](record.ts.md) — `RecordStatus`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/api/dashboard.api.ts`](../api/dashboard.api.ts.md)
- [`frontend/src/pages/dashboard/index.tsx`](../pages/dashboard/index.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `DashboardItem`

ชนิดข้อมูล (type) · export · [บรรทัด 4](../../../../../frontend/src/types/dashboard.ts#L4)

```ts
export interface DashboardItem {
```

### `DashboardSummary`

ชนิดข้อมูล (type) · export · [บรรทัด 14](../../../../../frontend/src/types/dashboard.ts#L14)

```ts
export interface DashboardSummary {
```

ตัวเลข Dashboard (สถานะ / ความเร่งด่วน เป็นรหัสจาก backend)
