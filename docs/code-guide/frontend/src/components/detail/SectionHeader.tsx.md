# `frontend/src/components/detail/SectionHeader.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/detail/`](README.md) · ไฟล์จริง: [`frontend/src/components/detail/SectionHeader.tsx`](../../../../../../frontend/src/components/detail/SectionHeader.tsx)

## ไฟล์นี้ทำอะไร

หัวข้อของแต่ละส่วนในแผง พร้อมปุ่ม Edit (ก่อนแก้) หรือ Cancel / Save (ระหว่างแก้) — ถ้าไม่มีสิทธิ์แก้ จะไม่แสดงปุ่ม

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/components/ui/Button.tsx`](../ui/Button.tsx.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/sections/InspectionSection.tsx`](sections/InspectionSection.tsx.md)
- [`frontend/src/components/detail/sections/PersonSection.tsx`](sections/PersonSection.tsx.md)
- [`frontend/src/components/detail/sections/ReportSection.tsx`](sections/ReportSection.tsx.md)
- [`frontend/src/components/detail/sections/RequestSection.tsx`](sections/RequestSection.tsx.md)
- [`frontend/src/pages/manage/ManagePanel.tsx`](../../pages/manage/ManagePanel.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import Button from '../ui/Button'
```

ดึงปุ่ม

**บรรทัด 3**

```tsx
type SectionHeaderProps = {
```

เริ่มบอกค่าที่รับ

**บรรทัด 4**

```tsx
  title: string
```

title — ชื่อหัวข้อ

**บรรทัด 5–6**

```tsx
  /** มีสิทธิ์แก้ไข (ไม่มีสิทธิ์ = ไม่แสดงปุ่ม) */
  editable?: boolean
```

editable — มีสิทธิ์แก้ไหม

**บรรทัด 7**

```tsx
  editing?: boolean
```

editing — กำลังแก้อยู่ไหม

**บรรทัด 8**

```tsx
  saving?: boolean
```

saving — กำลังบันทึกอยู่ไหม (ปิดปุ่ม Save กันกดซ้ำ)

**บรรทัด 9**

```tsx
  onEdit?: () => void
```

onEdit — กด Edit

**บรรทัด 10**

```tsx
  onSave?: () => void
```

onSave — กด Save

**บรรทัด 11**

```tsx
  onCancel?: () => void
```

onCancel — กด Cancel

**บรรทัด 12–13**

```tsx
  /** ปุ่มอื่นเพิ่มเติม (เช่น + Image / + File) */
  extra?: React.ReactNode
```

extra — ปุ่มอื่นเพิ่มเติม (เช่น + Image / + File ในส่วน Report)

**บรรทัด 14**

```tsx
}
```

ปิดรายการ

**บรรทัด 16**

```tsx
/** หัวส่วน + ปุ่ม Edit / Save / Cancel */
```

คอมเมนต์

**บรรทัด 17**

```tsx
export default function SectionHeader({ title, editable, editing, saving, onEdit, onSave, onCancel, extra }: SectionHeaderProps) {
```

ประกาศชิ้นส่วน SectionHeader

**บรรทัด 18**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 19**

```tsx
    <div className="sec-head">
```

กล่องหัวข้อ

**บรรทัด 20**

```tsx
      <h2>{title}</h2>
```

ชื่อหัวข้อ

**บรรทัด 21**

```tsx
      <div className="sec-actions">
```

กล่องปุ่มด้านขวา

**บรรทัด 22**

```tsx
        {extra}
```

ปุ่มเพิ่มเติม (ถ้ามี)

**บรรทัด 23**

```tsx
        {editable &&
```

ถ้ามีสิทธิ์แก้...

**บรรทัด 24–30**

```tsx
          (editing ? (
            <>
              <Button onClick={onCancel}>Cancel</Button>
              <Button variant="primary" icon="check" disabled={saving} onClick={onSave}>
                Save
              </Button>
            </>
```

...และกำลังแก้: แสดงปุ่ม Cancel และปุ่ม Save (ปิดไว้ระหว่างบันทึก)

**บรรทัด 31–35**

```tsx
          ) : (
            <Button icon="edit" onClick={onEdit}>
              Edit
            </Button>
          ))}
```

...และยังไม่แก้: แสดงปุ่ม Edit

**บรรทัด 36–39**

```tsx
      </div>
    </div>
  )
}
```

ปิดกล่องปุ่ม ปิดกล่องหัวข้อ ปิดการส่งคืน และปิดชิ้นส่วน
