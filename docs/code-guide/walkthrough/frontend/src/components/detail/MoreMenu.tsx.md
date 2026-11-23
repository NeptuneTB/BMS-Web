# `frontend/src/components/detail/MoreMenu.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/detail/MoreMenu.tsx`](../../../../../../../frontend/src/components/detail/MoreMenu.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ปุ่ม More ในหัวแผง: Print (พิมพ์แผง), Export (.json), Mark as Completed (ทำเครื่องหมายเสร็จ), Delete (ลบ — มีหน้าต่างยืนยัน)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (24 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 25**

```tsx
import { useState } from 'react'
```

ดึง useState

**บรรทัด 26**

```tsx
import { deleteRecord, markCompleted } from '../../api/inspections.api'
```

ดึงฟังก์ชันลบ Request และทำเครื่องหมายเสร็จ

**บรรทัด 27**

```tsx
import { usePermission } from '../../hooks/usePermission'
```

ดึงตารางสิทธิ์

**บรรทัด 28**

```tsx
import { toast } from '../../hooks/useToast'
```

ดึงฟังก์ชันข้อความแจ้งเตือนชั่วคราว

**บรรทัด 29**

```tsx
import type { Device } from '../../types/device'
```

ดึงนิยามอุปกรณ์

**บรรทัด 30**

```tsx
import type { MaintenanceRecord } from '../../types/record'
```

ดึงนิยาม Request

**บรรทัด 31**

```tsx
import { fmtDate } from '../../utils/date'
```

ดึงตัวจัดรูปแบบวันที่

**บรรทัด 32**

```tsx
import { downloadBlob } from '../../utils/file'
```

ดึงตัวช่วยดาวน์โหลดไฟล์

**บรรทัด 33**

```tsx
import { devLabel } from '../../utils/labels'
```

ดึงตัวช่วยชื่ออุปกรณ์

**บรรทัด 34**

```tsx
import ConfirmDialog from '../ui/ConfirmDialog'
```

ดึงหน้าต่างยืนยัน

**บรรทัด 35**

```tsx
import Icon from '../ui/Icon'
```

ดึงไอคอน

**บรรทัด 36**

```tsx
import MenuItem from '../ui/MenuItem'
```

ดึงรายการเมนู

**บรรทัด 37**

```tsx
import PopupMenu from '../ui/PopupMenu'
```

ดึงเมนูเด้ง

**บรรทัด 39**

```tsx
type MoreMenuProps = {
```

เริ่มบอกค่าที่รับ

**บรรทัด 40**

```tsx
  record: MaintenanceRecord
```

record — Request

**บรรทัด 41**

```tsx
  device: Device
```

device — อุปกรณ์

**บรรทัด 42–43**

```tsx
  /** หลังเปลี่ยนสถานะ (ให้แผงโหลดใหม่) */
  onChanged: () => void
```

onChanged — หลังเปลี่ยนสถานะ

**บรรทัด 44–45**

```tsx
  /** หลังลบรายการ */
  onDeleted: () => void
```

onDeleted — หลังลบ

**บรรทัด 46**

```tsx
}
```

ปิดรายการ

**บรรทัด 48**

```tsx
/** ปุ่ม More: Print / Export / Mark as Completed / Delete */
```

คอมเมนต์

**บรรทัด 49**

```tsx
export default function MoreMenu({ record, device, onChanged, onDeleted }: MoreMenuProps) {
```

ประกาศชิ้นส่วน MoreMenu

**บรรทัด 50**

```tsx
  const perm = usePermission()
```

หยิบตารางสิทธิ์

**บรรทัด 51**

```tsx
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
```

ตำแหน่งที่เปิดเมนู (null = ปิด)

**บรรทัด 52**

```tsx
  const [confirmDelete, setConfirmDelete] = useState(false)
```

หน้าต่างยืนยันลบเปิดอยู่ไหม

**บรรทัด 54**

```tsx
  /** Print (พิมพ์เฉพาะแผงรายละเอียด) */
```

คอมเมนต์

**บรรทัด 55**

```tsx
  function handlePrint() {
```

ฟังก์ชัน handlePrint

**บรรทัด 56**

```tsx
    document.body.classList.add('print-panel')
```

ใส่สไตล์ print-panel ให้ทั้งหน้า (CSS จะซ่อนทุกอย่างยกเว้นแผงตอนพิมพ์)

**บรรทัด 57**

```tsx
    window.print()
```

เปิดหน้าต่างพิมพ์ของเบราว์เซอร์

**บรรทัด 58**

```tsx
    setTimeout(() => document.body.classList.remove('print-panel'), 500)
```

ผ่านไปครึ่งวินาที เอาสไตล์ออก

**บรรทัด 59**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 61**

```tsx
  /** Export (.json) */
```

คอมเมนต์

**บรรทัด 62**

```tsx
  function handleExport() {
```

ฟังก์ชัน handleExport

**บรรทัด 63**

```tsx
    downloadBlob(new Blob([JSON.stringify({ device, record }, null, 2)], { type: 'application/json' }), `${record.id}.json`)
```

แปลงข้อมูลอุปกรณ์และงานเป็นข้อความ JSON (จัดย่อหน้าให้อ่านง่าย) แล้วดาวน์โหลดเป็นไฟล์ชื่อ รหัสงาน.json

**บรรทัด 64**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 66**

```tsx
  /** Mark as Completed */
```

คอมเมนต์

**บรรทัด 67**

```tsx
  async function handleMarkCompleted() {
```

ฟังก์ชัน handleMarkCompleted

**บรรทัด 68**

```tsx
    await markCompleted(record.id)
```

สั่งทำเครื่องหมายเสร็จ (รอให้เสร็จ)

**บรรทัด 69**

```tsx
    toast('เปลี่ยนสถานะเป็น เสร็จสิ้น')
```

แสดงข้อความ "เปลี่ยนสถานะเป็น เสร็จสิ้น"

**บรรทัด 70**

```tsx
    onChanged()
```

บอกแผงให้โหลดใหม่

**บรรทัด 71**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 73**

```tsx
  /** Delete (Admin) */
```

คอมเมนต์

**บรรทัด 74**

```tsx
  async function handleDelete() {
```

ฟังก์ชัน handleDelete (เรียกเมื่อกดยืนยันในหน้าต่าง)

**บรรทัด 75**

```tsx
    setConfirmDelete(false)
```

ปิดหน้าต่างยืนยัน

**บรรทัด 76**

```tsx
    await deleteRecord(record.id)
```

สั่งลบ (รอให้เสร็จ)

**บรรทัด 77**

```tsx
    toast('ลบรายการแล้ว')
```

แสดงข้อความ "ลบรายการแล้ว"

**บรรทัด 78**

```tsx
    onDeleted()
```

บอกแผงว่าลบแล้ว

**บรรทัด 79**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 81**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 82**

```tsx
    <>
```

กลุ่มเปล่า

**บรรทัด 83**

```tsx
      <div className="split">
```

ปุ่มแบบสองส่วน (ข้อความ + ลูกศร)

**บรรทัด 84**

```tsx
        <span className="split-l">More</span>
```

ข้อความ More

**บรรทัด 85–92**

```tsx
        <button
          className="split-r"
          type="button"
          aria-label="More actions"
          onClick={(e) => setAnchor(anchor ? null : e.currentTarget.parentElement)}
        >
          <Icon name="chevron" size={16} />
        </button>
```

ปุ่มลูกศร: กดแล้วเปิดเมนูใต้ปุ่มทั้งก้อน (ถ้าเปิดอยู่ให้ปิด)

**บรรทัด 93**

```tsx
      </div>
```

ปิดปุ่มสองส่วน

**บรรทัด 94**

```tsx
      <PopupMenu anchor={anchor} onClose={() => setAnchor(null)}>
```

เมนูเด้ง

**บรรทัด 95**

```tsx
        <MenuItem label="Print" onClick={handlePrint} />
```

รายการ Print

**บรรทัด 96**

```tsx
        <MenuItem label="Export (.json)" onClick={handleExport} />
```

รายการ Export (.json)

**บรรทัด 97**

```tsx
        {perm.canEdit() && record.status !== 'เสร็จสิ้น' && <MenuItem label="Mark as Completed" onClick={handleMarkCompleted} />}
```

รายการ Mark as Completed — แสดงเฉพาะคนที่แก้ได้ และงานยังไม่เสร็จ

**บรรทัด 98**

```tsx
        {perm.canDelete() && <MenuItem label="Delete this record" danger onClick={() => setConfirmDelete(true)} />}
```

รายการ Delete this record (สีแดง) — แสดงเฉพาะคนที่ลบได้ กดแล้วเปิดหน้าต่างยืนยัน

**บรรทัด 99**

```tsx
      </PopupMenu>
```

ปิดเมนู

**บรรทัด 100–107**

```tsx
      <ConfirmDialog
        open={confirmDelete}
        message={`ลบรายการวันที่ ${fmtDate(record.date)} ของ ${devLabel(device)} ?`}
        okLabel="Delete"
        danger
        onConfirm={handleDelete}
        onCancel={() => setConfirmDelete(false)}
      />
```

หน้าต่างยืนยันลบ: ข้อความ "ลบรายการวันที่ ... ของ ... ?" ปุ่ม Delete สีแดง ยืนยัน → handleDelete / ยกเลิก → ปิดหน้าต่าง

**บรรทัด 108–110**

```tsx
    </>
  )
}
```

ปิดกลุ่ม ปิดการส่งคืน และปิดชิ้นส่วน
