# `frontend/src/components/detail/DuplicateDialog.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/detail/DuplicateDialog.tsx`](../../../../../../../frontend/src/components/detail/DuplicateDialog.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

หน้าต่างคัดลอกงาน: เลือกวันที่ใหม่ แล้วสร้างงานใหม่ที่มีหัวข้อ Request เดิม (ส่วนข้อมูลช่างและลายเซ็นเว้นว่างให้กรอกใหม่)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (17 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 18**

```tsx
import { useState } from 'react'
```

ดึง useState

**บรรทัด 19**

```tsx
import { duplicateRecord } from '../../api/inspections.api'
```

ดึงฟังก์ชันคัดลอก Request

**บรรทัด 20**

```tsx
import { toast } from '../../hooks/useToast'
```

ดึงฟังก์ชันข้อความแจ้งเตือนชั่วคราว

**บรรทัด 21**

```tsx
import { todayStr } from '../../utils/date'
```

ดึงตัวช่วย "วันนี้"

**บรรทัด 22**

```tsx
import Button from '../ui/Button'
```

ดึงปุ่ม

**บรรทัด 23**

```tsx
import Modal from '../ui/Modal'
```

ดึงหน้าต่างกลางจอ

**บรรทัด 25**

```tsx
type DuplicateDialogProps = {
```

เริ่มบอกค่าที่รับ

**บรรทัด 26**

```tsx
  open: boolean
```

open — เปิดอยู่ไหม

**บรรทัด 27**

```tsx
  recordId: string
```

recordId — งานที่จะคัดลอก

**บรรทัด 28**

```tsx
  onClose: () => void
```

onClose — ทำอะไรเมื่อปิด

**บรรทัด 29**

```tsx
  onDone: (newId: string | null) => void
```

onDone — ทำอะไรเมื่อคัดลอกเสร็จ (ได้รหัสงานใหม่)

**บรรทัด 30**

```tsx
}
```

ปิดรายการ

**บรรทัด 32**

```tsx
/** เลือกวันใหม่แล้ว Duplicate */
```

คอมเมนต์

**บรรทัด 33**

```tsx
export default function DuplicateDialog({ open, recordId, onClose, onDone }: DuplicateDialogProps) {
```

ประกาศชิ้นส่วน DuplicateDialog

**บรรทัด 34**

```tsx
  const [date, setDate] = useState(todayStr())
```

วันที่ของงานใหม่ (เริ่มต้นเป็นวันนี้)

**บรรทัด 36**

```tsx
  async function submit() {
```

ฟังก์ชัน submit

**บรรทัด 37**

```tsx
    if (!date) return toast('กรุณาระบุวันที่', 'err')
```

ถ้าไม่ได้เลือกวันที่ แสดงข้อความสีแดงแล้วหยุด

**บรรทัด 38**

```tsx
    const newId = await duplicateRecord(recordId, date)
```

สั่งคัดลอก (รอผล ได้รหัสงานใหม่)

**บรรทัด 39**

```tsx
    toast('สร้างรายการใหม่แล้ว')
```

แสดงข้อความ "สร้างรายการใหม่แล้ว"

**บรรทัด 40**

```tsx
    onDone(newId)
```

ส่งรหัสงานใหม่ออกไป

**บรรทัด 41**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 43**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 44–54**

```tsx
    <Modal
      open={open}
      title="Duplicate request"
      onClose={onClose}
      footer={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={submit}>Duplicate</Button>
        </>
      }
    >
```

หน้าต่างกลางจอ หัวเรื่อง "Duplicate request" ปุ่มด้านล่าง Cancel และ Duplicate

**บรรทัด 55**

```tsx
      <div className="form-col">
```

กล่องเนื้อหา

**บรรทัด 56**

```tsx
        <p>คัดลอกหัวข้อ Request (Service, Description, Location) ไปเป็นรายการใหม่ ช่วงข้อมูลช่างและลายเซ็นจะว่างให้กรอกใหม่</p>
```

ข้อความอธิบายว่าคัดลอกอะไรบ้าง

**บรรทัด 57–60**

```tsx
        <label className="fld">
          วันที่ของรายการใหม่
          <input type="date" className="in" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
```

ช่องเลือกวันที่ของงานใหม่ (เปลี่ยนแล้วเก็บค่าใหม่)

**บรรทัด 61–64**

```tsx
      </div>
    </Modal>
  )
}
```

ปิดกล่อง ปิดหน้าต่าง ปิดการส่งคืน และปิดชิ้นส่วน
