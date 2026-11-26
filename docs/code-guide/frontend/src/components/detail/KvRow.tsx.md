# `frontend/src/components/detail/KvRow.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/detail/`](README.md) · ไฟล์จริง: [`frontend/src/components/detail/KvRow.tsx`](../../../../../../frontend/src/components/detail/KvRow.tsx) · 16 บรรทัด

## ไฟล์นี้ทำอะไร

แถวหัวข้อ : ค่า ในตารางรายละเอียด

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/sections/PersonSection.tsx`](sections/PersonSection.tsx.md)
- [`frontend/src/components/detail/sections/RequestSection.tsx`](sections/RequestSection.tsx.md)
- [`frontend/src/pages/manage/ManagePanel.tsx`](../../pages/manage/ManagePanel.tsx.md)
- [`frontend/src/pages/work-orders/WorkOrderDetail.tsx`](../../pages/work-orders/WorkOrderDetail.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `KvRow`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 8](../../../../../../frontend/src/components/detail/KvRow.tsx#L8)

```tsx
export default function KvRow({ label, children, className }: KvRowProps)
```

แถว label (ช่องซ้ายเทา) : value (ช่องขวาขาว) ในตาราง .kv
