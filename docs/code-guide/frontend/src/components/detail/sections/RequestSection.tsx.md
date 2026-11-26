# `frontend/src/components/detail/sections/RequestSection.tsx`

[หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `frontend/src/components/detail/sections/`](README.md) · ไฟล์จริง: [`frontend/src/components/detail/sections/RequestSection.tsx`](../../../../../../../frontend/src/components/detail/sections/RequestSection.tsx) · 276 บรรทัด

## ไฟล์นี้ทำอะไร

ส่วน Request: Model / S/N, Service, รายละเอียด, ตำแหน่ง, สถานะงาน, รอบตรวจ, เวลายืนยันอัตโนมัติ — แก้ได้ตามสิทธิ์

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`packages/shared/src/index.ts`](../../../../../packages/shared/src/index.ts.md) — `MAX_RECURRENCE_INTERVAL`
- [`frontend/src/api/inspections.api.ts`](../../../api/inspections.api.ts.md) — `reviewScheduleChange`
- [`frontend/src/api/status-codes.ts`](../../../api/status-codes.ts.md) — `woStatusToThai`
- [`frontend/src/config/routes.ts`](../../../config/routes.ts.md) — `workOrderPath`
- [`frontend/src/constants/status.ts`](../../../constants/status.ts.md) — `ADMIN_ONLY_STATUSES`, `AUTO_CONFIRM_UNITS`, `autoConfirmLabel`, `RECURRENCE_UNITS`, `recurrenceLabel`, `STATUSES`
- [`frontend/src/types/device.ts`](../../../types/device.ts.md) — `Device`
- [`frontend/src/types/record.ts`](../../../types/record.ts.md) — `MaintenanceRecord`, `RecordStatus`, `RecurrenceUnit`
- [`frontend/src/hooks/useToast.ts`](../../../hooks/useToast.ts.md) — `toast`
- [`frontend/src/schemas/equipment.schema.ts`](../../../schemas/equipment.schema.ts.md) — `equipmentDetailSchema`
- [`frontend/src/utils/date.ts`](../../../utils/date.ts.md) — `fmtDate`, `pad2`, `ymd`
- [`frontend/src/components/ui/StatusBadge.tsx`](../../ui/StatusBadge.tsx.md) — `StatusBadge`
- [`frontend/src/components/detail/KvRow.tsx`](../KvRow.tsx.md) — `KvRow`
- [`frontend/src/components/detail/SectionHeader.tsx`](../SectionHeader.tsx.md) — `SectionHeader`

**ใช้ไลบรารีภายนอก:** `react`, `react-router-dom`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/DetailPanel.tsx`](../DetailPanel.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `RequestPatch`

ชนิดข้อมูล (type) · export · [บรรทัด 17](../../../../../../../frontend/src/components/detail/sections/RequestSection.tsx#L17)

```tsx
export type RequestPatch = Pick<MaintenanceRecord, 'date' | 'service' | 'description' | 'location' | 'status' | 'autoConfirmHours'> & {
```

### `autoConfirmDue`

ฟังก์ชัน · [บรรทัด 34](../../../../../../../frontend/src/components/detail/sections/RequestSection.tsx#L34)

```tsx
function autoConfirmDue(r: MaintenanceRecord)
```

เวลาที่จะยืนยันอัตโนมัติ (null = ไม่มี)

### `splitHours`

ฟังก์ชัน · [บรรทัด 41](../../../../../../../frontend/src/components/detail/sections/RequestSection.tsx#L41)

```tsx
const splitHours = (h?: number | null) => (!h ? { amount: '', unit: 'day' } : h % 24 === 0 ? { amount: String(h / 24), unit: 'day' } : { amount: String(h), unit: 'hour' })
```

แปลงชั่วโมงเป็น จำนวน + หน่วย สำหรับช่องแก้ไข

### `RequestSection`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 44](../../../../../../../frontend/src/components/detail/sections/RequestSection.tsx#L44)

```tsx
export default function RequestSection({ record: r, device: d, canEdit, canApprove, onSave, canReviewSchedule, onChanged }: RequestSectionProps)
```

ส่วน Request: Detail (Model / S/N), Service, Description, Location, Work Status, ยืนยันงาน

#### `RequestSection › set`

ฟังก์ชันย่อย · [บรรทัด 50](../../../../../../../frontend/src/components/detail/sections/RequestSection.tsx#L50)

```tsx
const set = (patch: Partial<RequestPatch>) => setDraft((p) => (p ? { ...p, ...patch } : p))
```

#### `RequestSection › startEdit`

ฟังก์ชันย่อย · [บรรทัด 52](../../../../../../../frontend/src/components/detail/sections/RequestSection.tsx#L52)

```tsx
function startEdit()
```

#### `RequestSection › review`

ฟังก์ชันย่อย · [บรรทัด 68](../../../../../../../frontend/src/components/detail/sections/RequestSection.tsx#L68)

```tsx
async function review(approve: boolean)
```

อนุมัติ / ปฏิเสธคำขอเลื่อน-ข้ามรอบที่ค้างอยู่

#### `RequestSection › setAutoConfirm`

ฟังก์ชันย่อย · [บรรทัด 80](../../../../../../../frontend/src/components/detail/sections/RequestSection.tsx#L80)

```tsx
function setAutoConfirm(next: { amount: string; unit: string })
```

เปลี่ยนเวลายืนยันอัตโนมัติ (จำนวนว่าง = ปิด)

#### `RequestSection › save`

ฟังก์ชันย่อย · [บรรทัด 90](../../../../../../../frontend/src/components/detail/sections/RequestSection.tsx#L90)

```tsx
async function save()
```
