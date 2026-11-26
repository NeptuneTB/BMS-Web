# `frontend/src/components/detail/SlidePanel.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/detail/`](README.md) · ไฟล์จริง: [`frontend/src/components/detail/SlidePanel.tsx`](../../../../../../frontend/src/components/detail/SlidePanel.tsx) · 40 บรรทัด

## ไฟล์นี้ทำอะไร

แผงสไลด์จากด้านขวา (ใช้ร่วมกัน: รายละเอียด, เพิ่ม Request, จัดการบัญชี, Work Order) ปิดด้วยปุ่ม X หรือ Esc

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/hooks/useEscape.ts`](../../hooks/useEscape.ts.md) — `useEscape`
- [`frontend/src/components/ui/Icon.tsx`](../ui/Icon.tsx.md) — `Icon`

**ใช้ไลบรารีภายนอก:** `react`, `react-dom`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/DetailPanel.tsx`](DetailPanel.tsx.md)
- [`frontend/src/pages/manage/AccountForm.tsx`](../../pages/manage/AccountForm.tsx.md)
- [`frontend/src/pages/manage/ManagePanel.tsx`](../../pages/manage/ManagePanel.tsx.md)
- [`frontend/src/pages/my-request/AddRequestForm.tsx`](../../pages/my-request/AddRequestForm.tsx.md)
- [`frontend/src/pages/work-orders/WorkOrderDetail.tsx`](../../pages/work-orders/WorkOrderDetail.tsx.md)
- [`frontend/src/pages/work-orders/WorkOrderForm.tsx`](../../pages/work-orders/WorkOrderForm.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `SlidePanel`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 14](../../../../../../frontend/src/components/detail/SlidePanel.tsx#L14)

```tsx
export default function SlidePanel({ open, onClose, head, children }: SlidePanelProps)
```

แผงสไลด์ด้านขวา (ใช้ร่วมกัน: รายละเอียดอุปกรณ์ / เพิ่ม Request / จัดการบัญชี)
