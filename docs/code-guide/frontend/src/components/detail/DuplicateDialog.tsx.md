# `frontend/src/components/detail/DuplicateDialog.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/detail/`](README.md) · ไฟล์จริง: [`frontend/src/components/detail/DuplicateDialog.tsx`](../../../../../../frontend/src/components/detail/DuplicateDialog.tsx)

## ไฟล์นี้ทำอะไร

หน้าต่างคัดลอกงาน: เลือกวันที่ใหม่ แล้วสร้างงานใหม่ที่มีหัวข้อ Request เดิม (ส่วนข้อมูลช่างและลายเซ็นเว้นว่างให้กรอกใหม่)

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/api/inspections.api.ts`](../../api/inspections.api.ts.md)
- [`frontend/src/components/ui/Button.tsx`](../ui/Button.tsx.md)
- [`frontend/src/components/ui/Modal.tsx`](../ui/Modal.tsx.md)
- [`frontend/src/hooks/useToast.ts`](../../hooks/useToast.ts.md)
- [`frontend/src/utils/date.ts`](../../utils/date.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/DetailHeader.tsx`](DetailHeader.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import { useState } from 'react'
```

ดึง useState

**บรรทัด 2**

```tsx
import { duplicateRecord } from '../../api/inspections.api'
```

ดึงฟังก์ชันคัดลอก Request

**บรรทัด 3**

```tsx
import { toast } from '../../hooks/useToast'
```

ดึงฟังก์ชันข้อความแจ้งเตือนชั่วคราว

**บรรทัด 4**

```tsx
import { todayStr } from '../../utils/date'
```

ดึงตัวช่วย "วันนี้"

**บรรทัด 5**

```tsx
import Button from '../ui/Button'
```

ดึงปุ่ม

**บรรทัด 6**

```tsx
import Modal from '../ui/Modal'
```

ดึงหน้าต่างกลางจอ

**บรรทัด 8**

```tsx
type DuplicateDialogProps = {
```

เริ่มบอกค่าที่รับ

**บรรทัด 9**

```tsx
  open: boolean
```

open — เปิดอยู่ไหม

**บรรทัด 10**

```tsx
  recordId: string
```

recordId — งานที่จะคัดลอก

**บรรทัด 11**

```tsx
  onClose: () => void
```

onClose — ทำอะไรเมื่อปิด

**บรรทัด 12**

```tsx
  onDone: (newId: string | null) => void
```

onDone — ทำอะไรเมื่อคัดลอกเสร็จ (ได้รหัสงานใหม่)

**บรรทัด 13**

```tsx
}
```

ปิดรายการ

**บรรทัด 15**

```tsx
/** เลือกวันใหม่แล้ว Duplicate */
```

คอมเมนต์

**บรรทัด 16**

```tsx
export default function DuplicateDialog({ open, recordId, onClose, onDone }: DuplicateDialogProps) {
```

ประกาศชิ้นส่วน DuplicateDialog

**บรรทัด 17**

```tsx
  const [date, setDate] = useState(todayStr())
```

วันที่ของงานใหม่ (เริ่มต้นเป็นวันนี้)

**บรรทัด 19**

```tsx
  async function submit() {
```

ฟังก์ชัน submit

**บรรทัด 20**

```tsx
    if (!date) return toast('กรุณาระบุวันที่', 'err')
```

ถ้าไม่ได้เลือกวันที่ แสดงข้อความสีแดงแล้วหยุด

**บรรทัด 21**

```tsx
    const newId = await duplicateRecord(recordId, date)
```

สั่งคัดลอก (รอผล ได้รหัสงานใหม่)

**บรรทัด 22**

```tsx
    toast('สร้างรายการใหม่แล้ว')
```

แสดงข้อความ "สร้างรายการใหม่แล้ว"

**บรรทัด 23**

```tsx
    onDone(newId)
```

ส่งรหัสงานใหม่ออกไป

**บรรทัด 24**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 26**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 27–37**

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

**บรรทัด 38**

```tsx
      <div className="form-col">
```

กล่องเนื้อหา

**บรรทัด 39**

```tsx
        <p>คัดลอกหัวข้อ Request (Service, Description, Location) ไปเป็นรายการใหม่ ช่วงข้อมูลช่างและลายเซ็นจะว่างให้กรอกใหม่</p>
```

ข้อความอธิบายว่าคัดลอกอะไรบ้าง

**บรรทัด 40–43**

```tsx
        <label className="fld">
          วันที่ของรายการใหม่
          <input type="date" className="in" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
```

ช่องเลือกวันที่ของงานใหม่ (เปลี่ยนแล้วเก็บค่าใหม่)

**บรรทัด 44–47**

```tsx
      </div>
    </Modal>
  )
}
```

ปิดกล่อง ปิดหน้าต่าง ปิดการส่งคืน และปิดชิ้นส่วน
