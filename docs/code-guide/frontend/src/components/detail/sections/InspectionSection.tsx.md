# `frontend/src/components/detail/sections/InspectionSection.tsx`

[หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `frontend/src/components/detail/sections/`](README.md) · ไฟล์จริง: [`frontend/src/components/detail/sections/InspectionSection.tsx`](../../../../../../../frontend/src/components/detail/sections/InspectionSection.tsx) · 140 บรรทัด

## ไฟล์นี้ทำอะไร

ส่วน Inspection Details: ฟอร์มตรวจไฟฟ้า (หม้อแปลง / MDB / HV) แสดงและแก้ค่าแต่ละหัวข้อ

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/types/device.ts`](../../../types/device.ts.md) — `InspectionField`, `InspectionValue`
- [`frontend/src/components/detail/SectionHeader.tsx`](../SectionHeader.tsx.md) — `SectionHeader`

**ใช้ไลบรารีภายนอก:** `react`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/DetailPanel.tsx`](../DetailPanel.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `InspectionSection`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 15](../../../../../../../frontend/src/components/detail/sections/InspectionSection.tsx#L15)

```tsx
export default function InspectionSection({ form, value, canEdit, onSave }: InspectionSectionProps)
```

ส่วน Inspection Details (ฟอร์มไฟฟ้า trafo / mdb / hv)

#### `InspectionSection › v`

ฟังก์ชันย่อย · [บรรทัด 20](../../../../../../../frontend/src/components/detail/sections/InspectionSection.tsx#L20)

```tsx
const v = (k: string) => data[k] ?? {}
```

#### `InspectionSection › set`

ฟังก์ชันย่อย · [บรรทัด 21](../../../../../../../frontend/src/components/detail/sections/InspectionSection.tsx#L21)

```tsx
const set = (k: string, patch: Partial<InspectionValue>) => setDraft((d) => (d ? { ...d, [k]: { ...d[k], ...patch } } : d))
```

#### `InspectionSection › pair`

ฟังก์ชันย่อย · [บรรทัด 24](../../../../../../../frontend/src/components/detail/sections/InspectionSection.tsx#L24)

```tsx
const pair = (k: string) => {
```

ช่องติ๊ก ปกติ / ต้องปรับปรุง (เลือกได้ทีละอัน)

#### `InspectionSection › toggleOpt`

ฟังก์ชันย่อย · [บรรทัด 40](../../../../../../../frontend/src/components/detail/sections/InspectionSection.tsx#L40)

```tsx
const toggleOpt = (k: string, o: string, on: boolean) => {
```

#### `InspectionSection › save`

ฟังก์ชันย่อย · [บรรทัด 45](../../../../../../../frontend/src/components/detail/sections/InspectionSection.tsx#L45)

```tsx
async function save()
```
