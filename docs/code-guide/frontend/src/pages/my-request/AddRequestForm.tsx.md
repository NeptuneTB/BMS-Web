# `frontend/src/pages/my-request/AddRequestForm.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/my-request/`](README.md) · ไฟล์จริง: [`frontend/src/pages/my-request/AddRequestForm.tsx`](../../../../../../frontend/src/pages/my-request/AddRequestForm.tsx) · 229 บรรทัด

## ไฟล์นี้ทำอะไร

แผงเพิ่ม Request: วันที่ อุปกรณ์ Service ตำแหน่ง รายละเอียด รอบตรวจซ้ำ เวลายืนยันอัตโนมัติ

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`packages/shared/src/index.ts`](../../../../packages/shared/src/index.ts.md) — `MAX_RECURRENCE_INTERVAL`
- [`frontend/src/api/equipment.api.ts`](../../api/equipment.api.ts.md) — `listEquipment`
- [`frontend/src/api/inspections.api.ts`](../../api/inspections.api.ts.md) — `createMyRequest`
- [`frontend/src/api/query-keys.ts`](../../api/query-keys.ts.md) — `queryKeys`
- [`frontend/src/components/detail/SlidePanel.tsx`](../../components/detail/SlidePanel.tsx.md) — `SlidePanel`
- [`frontend/src/components/ui/Button.tsx`](../../components/ui/Button.tsx.md) — `Button`
- [`frontend/src/components/ui/Icon.tsx`](../../components/ui/Icon.tsx.md) — `Icon`
- [`frontend/src/components/ui/MenuItem.tsx`](../../components/ui/MenuItem.tsx.md) — `MenuItem`
- [`frontend/src/components/ui/PopupMenu.tsx`](../../components/ui/PopupMenu.tsx.md) — `PopupMenu`
- [`frontend/src/constants/categories.ts`](../../constants/categories.ts.md) — `CATEGORIES`
- [`frontend/src/constants/status.ts`](../../constants/status.ts.md) — `AUTO_CONFIRM_UNITS`, `autoConfirmLabel`, `RECURRENCE_UNITS`, `recurrenceLabel`
- [`frontend/src/hooks/useToast.ts`](../../hooks/useToast.ts.md) — `toast`
- [`frontend/src/types/device.ts`](../../types/device.ts.md) — `DeviceCategory`
- [`frontend/src/types/record.ts`](../../types/record.ts.md) — `RecurrenceUnit`
- [`frontend/src/utils/date.ts`](../../utils/date.ts.md) — `todayStr`
- [`frontend/src/utils/labels.ts`](../../utils/labels.ts.md) — `devLabel`

**ใช้ไลบรารีภายนอก:** `react`, `@tanstack/react-query`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/pages/my-request/index.tsx`](index.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `empty`

ฟังก์ชัน · [บรรทัด 25](../../../../../../frontend/src/pages/my-request/AddRequestForm.tsx#L25)

```tsx
const empty = () => ({
```

### `toHours`

ฟังก์ชัน · [บรรทัด 40](../../../../../../frontend/src/pages/my-request/AddRequestForm.tsx#L40)

```tsx
function toHours(f: ReturnType<typeof empty>)
```

แปลงค่าที่เลือกในฟอร์มเป็นจำนวนชั่วโมง (null = ไม่ยืนยันอัตโนมัติ)

### `AddRequestForm`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 47](../../../../../../frontend/src/pages/my-request/AddRequestForm.tsx#L47)

```tsx
export default function AddRequestForm({ onDone, onClose }: AddRequestFormProps)
```

แผงเพิ่ม Request: Date / Device / Device Name / Service / Location / Description / ยืนยันอัตโนมัติ

#### `AddRequestForm › set`

ฟังก์ชันย่อย · [บรรทัด 50](../../../../../../frontend/src/pages/my-request/AddRequestForm.tsx#L50)

```tsx
const set = (patch: Partial<ReturnType<typeof empty>>) => setF((p) => ({ ...p, ...patch }))
```

#### `AddRequestForm › onDeviceChange`

ฟังก์ชันย่อย · [บรรทัด 59](../../../../../../frontend/src/pages/my-request/AddRequestForm.tsx#L59)

```tsx
function onDeviceChange(deviceId: string)
```

เปลี่ยนอุปกรณ์ -> เติม Location ให้ (แก้ไขได้)

#### `AddRequestForm › handleSubmit`

ฟังก์ชันย่อย · [บรรทัด 65](../../../../../../frontend/src/pages/my-request/AddRequestForm.tsx#L65)

```tsx
async function handleSubmit(e?: React.FormEvent)
```

บันทึก

#### `AddRequestForm › req`

ฟังก์ชันย่อย · [บรรทัด 87](../../../../../../frontend/src/pages/my-request/AddRequestForm.tsx#L87)

```tsx
const req = (t: string) => (
```
