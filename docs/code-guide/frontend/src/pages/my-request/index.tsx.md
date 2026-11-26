# `frontend/src/pages/my-request/index.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/my-request/`](README.md) · ไฟล์จริง: [`frontend/src/pages/my-request/index.tsx`](../../../../../../frontend/src/pages/my-request/index.tsx) · 68 บรรทัด

## ไฟล์นี้ทำอะไร

หน้า My Request: รายการที่ตัวเองแจ้ง + ปุ่มเพิ่ม Request

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/api/inspections.api.ts`](../../api/inspections.api.ts.md) — `listMyRequests`
- [`frontend/src/api/query-keys.ts`](../../api/query-keys.ts.md) — `queryKeys`
- [`frontend/src/components/detail/DetailPanel.tsx`](../../components/detail/DetailPanel.tsx.md) — `DetailPanel`
- [`frontend/src/components/ui/Button.tsx`](../../components/ui/Button.tsx.md) — `Button`
- [`frontend/src/components/ui/ListTable.tsx`](../../components/ui/ListTable.tsx.md) — `ListTable`
- [`frontend/src/utils/labels.ts`](../../utils/labels.ts.md) — `devLabel`
- [`frontend/src/pages/my-request/AddRequestForm.tsx`](AddRequestForm.tsx.md) — `AddRequestForm`

**ใช้ไลบรารีภายนอก:** `react`, `@tanstack/react-query`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/app/router/routes.tsx`](../../app/router/routes.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `MyRequest`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 14](../../../../../../frontend/src/pages/my-request/index.tsx#L14)

```tsx
export default function MyRequest()
```

หน้า My Request: รายการที่ตัวเองแจ้ง + เพิ่ม Request

#### `MyRequest › openAddRequest`

ฟังก์ชันย่อย · [บรรทัด 24](../../../../../../frontend/src/pages/my-request/index.tsx#L24)

```tsx
function openAddRequest()
```

เปิดฟอร์มเพิ่ม Request
