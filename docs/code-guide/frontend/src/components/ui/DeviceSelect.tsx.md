# `frontend/src/components/ui/DeviceSelect.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/ui/`](README.md) · ไฟล์จริง: [`frontend/src/components/ui/DeviceSelect.tsx`](../../../../../../frontend/src/components/ui/DeviceSelect.tsx) · 57 บรรทัด

## ไฟล์นี้ทำอะไร

ช่องเลือกอุปกรณ์แบบรายการเลื่อนได้ แบ่งกลุ่มตามหมวด และจำกัดความสูงไม่ให้ทับปุ่ม

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/constants/categories.ts`](../../constants/categories.ts.md) — `CATEGORIES`
- [`frontend/src/types/device.ts`](../../types/device.ts.md) — `Device`
- [`frontend/src/utils/labels.ts`](../../utils/labels.ts.md) — `devLabel`
- [`frontend/src/components/ui/Icon.tsx`](Icon.tsx.md) — `Icon`
- [`frontend/src/components/ui/MenuItem.tsx`](MenuItem.tsx.md) — `MenuItem`
- [`frontend/src/components/ui/PopupMenu.tsx`](PopupMenu.tsx.md) — `PopupMenu`

**ใช้ไลบรารีภายนอก:** `react`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/pages/reports/index.tsx`](../../pages/reports/index.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `DeviceSelect`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 17](../../../../../../frontend/src/components/ui/DeviceSelect.tsx#L17)

```tsx
export default function DeviceSelect({ devices, value, onChange, placeholder = 'เลือกอุปกรณ์' }: DeviceSelectProps)
```

ช่องเลือกอุปกรณ์ (แทน <select> — กำหนดความสูงรายการได้ และแยกกลุ่มตามหมวด)
