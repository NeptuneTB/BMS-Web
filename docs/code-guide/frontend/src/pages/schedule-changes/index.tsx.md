# `frontend/src/pages/schedule-changes/index.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/schedule-changes/`](README.md) · ไฟล์จริง: [`frontend/src/pages/schedule-changes/index.tsx`](../../../../../../frontend/src/pages/schedule-changes/index.tsx) · 147 บรรทัด

## ไฟล์นี้ทำอะไร

หน้าคำขอเลื่อน / ข้ามรอบ: รายการคำขอ กรองตามสถานะ Admin อนุมัติ / ปฏิเสธ (พร้อมเหตุผล)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/api/inspections.api.ts`](../../api/inspections.api.ts.md) — `listAllScheduleChanges`, `reviewScheduleChange`, `ScheduleChangeWithDevice`
- [`frontend/src/api/query-keys.ts`](../../api/query-keys.ts.md) — `queryKeys`
- [`frontend/src/components/ui/Button.tsx`](../../components/ui/Button.tsx.md) — `Button`
- [`frontend/src/components/ui/Modal.tsx`](../../components/ui/Modal.tsx.md) — `Modal`
- [`frontend/src/config/routes.ts`](../../config/routes.ts.md) — `devicePath`
- [`frontend/src/hooks/useToast.ts`](../../hooks/useToast.ts.md) — `toast`
- [`frontend/src/types/record.ts`](../../types/record.ts.md) — `ScheduleChange`
- [`frontend/src/utils/date.ts`](../../utils/date.ts.md) — `fmtDate`
- [`frontend/src/utils/labels.ts`](../../utils/labels.ts.md) — `catLabel`, `devLabel`

**ใช้ไลบรารีภายนอก:** `react`, `@tanstack/react-query`, `react-router-dom`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/app/router/routes.tsx`](../../app/router/routes.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `ScheduleChanges`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 18](../../../../../../frontend/src/pages/schedule-changes/index.tsx#L18)

```tsx
export default function ScheduleChanges()
```

คำขอเลื่อน / ข้ามรอบ: Admin อนุมัติ / ปฏิเสธ (open-questions ข้อ 5)

#### `ScheduleChanges › submit`

ฟังก์ชันย่อย · [บรรทัด 29](../../../../../../frontend/src/pages/schedule-changes/index.tsx#L29)

```tsx
async function submit()
```
