# `frontend/src/components/detail/SectionHeader.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/detail/SectionHeader.tsx`](../../../../../../../frontend/src/components/detail/SectionHeader.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

หัวข้อของแต่ละส่วนในแผง พร้อมปุ่ม Edit (ก่อนแก้) หรือ Cancel / Save (ระหว่างแก้) — ถ้าไม่มีสิทธิ์แก้ จะไม่แสดงปุ่ม

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (17 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 18**

```tsx
import Button from '../ui/Button'
```

ดึงปุ่ม

**บรรทัด 20**

```tsx
type SectionHeaderProps = {
```

เริ่มบอกค่าที่รับ

**บรรทัด 21**

```tsx
  title: string
```

title — ชื่อหัวข้อ

**บรรทัด 22–23**

```tsx
  /** มีสิทธิ์แก้ไข (ไม่มีสิทธิ์ = ไม่แสดงปุ่ม) */
  editable?: boolean
```

editable — มีสิทธิ์แก้ไหม

**บรรทัด 24**

```tsx
  editing?: boolean
```

editing — กำลังแก้อยู่ไหม

**บรรทัด 25**

```tsx
  saving?: boolean
```

saving — กำลังบันทึกอยู่ไหม (ปิดปุ่ม Save กันกดซ้ำ)

**บรรทัด 26**

```tsx
  onEdit?: () => void
```

onEdit — กด Edit

**บรรทัด 27**

```tsx
  onSave?: () => void
```

onSave — กด Save

**บรรทัด 28**

```tsx
  onCancel?: () => void
```

onCancel — กด Cancel

**บรรทัด 29–30**

```tsx
  /** ปุ่มอื่นเพิ่มเติม (เช่น + Image / + File) */
  extra?: React.ReactNode
```

extra — ปุ่มอื่นเพิ่มเติม (เช่น + Image / + File ในส่วน Report)

**บรรทัด 31**

```tsx
}
```

ปิดรายการ

**บรรทัด 33**

```tsx
/** หัวส่วน + ปุ่ม Edit / Save / Cancel */
```

คอมเมนต์

**บรรทัด 34**

```tsx
export default function SectionHeader({ title, editable, editing, saving, onEdit, onSave, onCancel, extra }: SectionHeaderProps) {
```

ประกาศชิ้นส่วน SectionHeader

**บรรทัด 35**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 36**

```tsx
    <div className="sec-head">
```

กล่องหัวข้อ

**บรรทัด 37**

```tsx
      <h2>{title}</h2>
```

ชื่อหัวข้อ

**บรรทัด 38**

```tsx
      <div className="sec-actions">
```

กล่องปุ่มด้านขวา

**บรรทัด 39**

```tsx
        {extra}
```

ปุ่มเพิ่มเติม (ถ้ามี)

**บรรทัด 40**

```tsx
        {editable &&
```

ถ้ามีสิทธิ์แก้...

**บรรทัด 41–47**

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

**บรรทัด 48–52**

```tsx
          ) : (
            <Button icon="edit" onClick={onEdit}>
              Edit
            </Button>
          ))}
```

...และยังไม่แก้: แสดงปุ่ม Edit

**บรรทัด 53–56**

```tsx
      </div>
    </div>
  )
}
```

ปิดกล่องปุ่ม ปิดกล่องหัวข้อ ปิดการส่งคืน และปิดชิ้นส่วน
