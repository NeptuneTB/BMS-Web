# `frontend/src/components/detail/DuplicateDialog.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/detail/`](README.md) · ไฟล์จริง: [`frontend/src/components/detail/DuplicateDialog.tsx`](../../../../../../frontend/src/components/detail/DuplicateDialog.tsx) · 48 บรรทัด

## ไฟล์นี้ทำอะไร

กล่องเลือกวันใหม่สำหรับ Duplicate รายการ

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/api/inspections.api.ts`](../../api/inspections.api.ts.md) — `duplicateRecord`
- [`frontend/src/hooks/useToast.ts`](../../hooks/useToast.ts.md) — `toast`
- [`frontend/src/utils/date.ts`](../../utils/date.ts.md) — `todayStr`
- [`frontend/src/components/ui/Button.tsx`](../ui/Button.tsx.md) — `Button`
- [`frontend/src/components/ui/Modal.tsx`](../ui/Modal.tsx.md) — `Modal`

**ใช้ไลบรารีภายนอก:** `react`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/DetailHeader.tsx`](DetailHeader.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `DuplicateDialog`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 16](../../../../../../frontend/src/components/detail/DuplicateDialog.tsx#L16)

```tsx
export default function DuplicateDialog({ open, recordId, onClose, onDone }: DuplicateDialogProps)
```

เลือกวันใหม่แล้ว Duplicate

#### `DuplicateDialog › submit`

ฟังก์ชันย่อย · [บรรทัด 19](../../../../../../frontend/src/components/detail/DuplicateDialog.tsx#L19)

```tsx
async function submit()
```
