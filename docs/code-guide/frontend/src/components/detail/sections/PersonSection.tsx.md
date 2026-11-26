# `frontend/src/components/detail/sections/PersonSection.tsx`

[หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `frontend/src/components/detail/sections/`](README.md) · ไฟล์จริง: [`frontend/src/components/detail/sections/PersonSection.tsx`](../../../../../../../frontend/src/components/detail/sections/PersonSection.tsx) · 76 บรรทัด

## ไฟล์นี้ทำอะไร

ส่วน Service Person / Customer: บริษัท ชื่อ ลายเซ็น วันที่

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/types/record.ts`](../../../types/record.ts.md) — `SignatureBlock`
- [`frontend/src/utils/date.ts`](../../../utils/date.ts.md) — `fmtDate`
- [`frontend/src/components/ui/SignaturePad.tsx`](../../ui/SignaturePad.tsx.md) — `SignaturePad`
- [`frontend/src/components/detail/KvRow.tsx`](../KvRow.tsx.md) — `KvRow`
- [`frontend/src/components/detail/SectionHeader.tsx`](../SectionHeader.tsx.md) — `SectionHeader`

**ใช้ไลบรารีภายนอก:** `react`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/DetailPanel.tsx`](../DetailPanel.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `PersonSection`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 17](../../../../../../../frontend/src/components/detail/sections/PersonSection.tsx#L17)

```tsx
export default function PersonSection({ title, value: p, canEdit, defaults, onSave }: PersonSectionProps)
```

ส่วน Service Person / Customer: Company, Name, Signature, Date

#### `PersonSection › set`

ฟังก์ชันย่อย · [บรรทัด 20](../../../../../../../frontend/src/components/detail/sections/PersonSection.tsx#L20)

```tsx
const set = (patch: Partial<SignatureBlock>) => setDraft((d) => (d ? { ...d, ...patch } : d))
```

#### `PersonSection › save`

ฟังก์ชันย่อย · [บรรทัด 22](../../../../../../../frontend/src/components/detail/sections/PersonSection.tsx#L22)

```tsx
async function save()
```
