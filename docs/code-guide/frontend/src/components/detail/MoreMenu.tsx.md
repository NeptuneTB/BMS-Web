# `frontend/src/components/detail/MoreMenu.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/detail/`](README.md) · ไฟล์จริง: [`frontend/src/components/detail/MoreMenu.tsx`](../../../../../../frontend/src/components/detail/MoreMenu.tsx)

## ไฟล์นี้ทำอะไร

ปุ่ม More ในหัวแผง: Print, Export (.json), ส่งงาน (ช่าง), ยืนยันงาน / ส่งกลับแก้ไข (Admin), Mark as Completed (Admin), Delete (มีหน้าต่างยืนยัน)

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/api/inspections.api.ts`](../../api/inspections.api.ts.md)
- [`frontend/src/components/ui/ConfirmDialog.tsx`](../ui/ConfirmDialog.tsx.md)
- [`frontend/src/components/ui/Icon.tsx`](../ui/Icon.tsx.md)
- [`frontend/src/components/ui/MenuItem.tsx`](../ui/MenuItem.tsx.md)
- [`frontend/src/components/ui/PopupMenu.tsx`](../ui/PopupMenu.tsx.md)
- [`frontend/src/hooks/usePermission.ts`](../../hooks/usePermission.ts.md)
- [`frontend/src/hooks/useToast.ts`](../../hooks/useToast.ts.md)
- [`frontend/src/types/device.ts`](../../types/device.ts.md)
- [`frontend/src/types/record.ts`](../../types/record.ts.md)
- [`frontend/src/utils/date.ts`](../../utils/date.ts.md)
- [`frontend/src/utils/file.ts`](../../utils/file.ts.md)
- [`frontend/src/utils/labels.ts`](../../utils/labels.ts.md)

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
import { confirmRecord, deleteRecord, markCompleted, rejectRecord, submitForConfirmation } from '../../api/inspections.api'
```

ดึงฟังก์ชัน Request: ยืนยันงาน, ลบ, ทำเครื่องหมายเสร็จ, ส่งกลับ, ส่งงาน

**บรรทัด 3**

```tsx
import { usePermission } from '../../hooks/usePermission'
```

ดึงตารางสิทธิ์

**บรรทัด 4**

```tsx
import { toast } from '../../hooks/useToast'
```

ดึงฟังก์ชันข้อความแจ้งเตือนชั่วคราว

**บรรทัด 5**

```tsx
import type { Device } from '../../types/device'
```

ดึงนิยามอุปกรณ์

**บรรทัด 6**

```tsx
import type { MaintenanceRecord } from '../../types/record'
```

ดึงนิยาม Request

**บรรทัด 7**

```tsx
import { fmtDate } from '../../utils/date'
```

ดึงตัวจัดรูปแบบวันที่

**บรรทัด 8**

```tsx
import { downloadBlob } from '../../utils/file'
```

ดึงตัวช่วยดาวน์โหลดไฟล์

**บรรทัด 9**

```tsx
import { devLabel } from '../../utils/labels'
```

ดึงตัวช่วยชื่ออุปกรณ์

**บรรทัด 10**

```tsx
import ConfirmDialog from '../ui/ConfirmDialog'
```

ดึงหน้าต่างยืนยัน

**บรรทัด 11**

```tsx
import Icon from '../ui/Icon'
```

ดึงไอคอน

**บรรทัด 12**

```tsx
import MenuItem from '../ui/MenuItem'
```

ดึงรายการเมนู

**บรรทัด 13**

```tsx
import PopupMenu from '../ui/PopupMenu'
```

ดึงเมนูเด้ง

**บรรทัด 15**

```tsx
type MoreMenuProps = {
```

เริ่มบอกค่าที่รับ

**บรรทัด 16**

```tsx
  record: MaintenanceRecord
```

record — Request

**บรรทัด 17**

```tsx
  device: Device
```

device — อุปกรณ์

**บรรทัด 18–19**

```tsx
  /** หลังเปลี่ยนสถานะ (ให้แผงโหลดใหม่) */
  onChanged: () => void
```

onChanged — หลังเปลี่ยนสถานะ

**บรรทัด 20–21**

```tsx
  /** หลังลบรายการ */
  onDeleted: () => void
```

onDeleted — หลังลบ

**บรรทัด 22**

```tsx
}
```

ปิดรายการ

**บรรทัด 24**

```tsx
/** ปุ่ม More: Print / Export / ส่งงาน / ยืนยันงาน / ส่งกลับแก้ไข / Mark as Completed / Delete */
```

คอมเมนต์: รายการในเมนู More

**บรรทัด 25**

```tsx
export default function MoreMenu({ record, device, onChanged, onDeleted }: MoreMenuProps) {
```

ประกาศชิ้นส่วน MoreMenu

**บรรทัด 26**

```tsx
  const perm = usePermission()
```

หยิบตารางสิทธิ์

**บรรทัด 27**

```tsx
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
```

ตำแหน่งที่เปิดเมนู (null = ปิด)

**บรรทัด 28**

```tsx
  const [confirmDelete, setConfirmDelete] = useState(false)
```

หน้าต่างยืนยันลบเปิดอยู่ไหม

**บรรทัด 30**

```tsx
  /** Print (พิมพ์เฉพาะแผงรายละเอียด) */
```

คอมเมนต์

**บรรทัด 31**

```tsx
  function handlePrint() {
```

ฟังก์ชัน handlePrint

**บรรทัด 32**

```tsx
    document.body.classList.add('print-panel')
```

ใส่สไตล์ print-panel ให้ทั้งหน้า (CSS จะซ่อนทุกอย่างยกเว้นแผงตอนพิมพ์)

**บรรทัด 33**

```tsx
    window.print()
```

เปิดหน้าต่างพิมพ์ของเบราว์เซอร์

**บรรทัด 34**

```tsx
    setTimeout(() => document.body.classList.remove('print-panel'), 500)
```

ผ่านไปครึ่งวินาที เอาสไตล์ออก

**บรรทัด 35**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 37**

```tsx
  /** Export (.json) */
```

คอมเมนต์

**บรรทัด 38**

```tsx
  function handleExport() {
```

ฟังก์ชัน handleExport

**บรรทัด 39**

```tsx
    downloadBlob(new Blob([JSON.stringify({ device, record }, null, 2)], { type: 'application/json' }), `${record.id}.json`)
```

แปลงข้อมูลอุปกรณ์และงานเป็นข้อความ JSON (จัดย่อหน้าให้อ่านง่าย) แล้วดาวน์โหลดเป็นไฟล์ชื่อ รหัสงาน.json

**บรรทัด 40**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 42**

```tsx
  /** เรียก API แล้วแจ้งผล (error เป็น toast สีแดง) */
```

คอมเมนต์

**บรรทัด 43**

```tsx
  async function run(fn: () => Promise<void>, ok: string) {
```

ฟังก์ชัน run: เรียกงานที่ส่งมา (เช่น ส่งงาน / ยืนยัน) แล้วแจ้งผล

**บรรทัด 44–47**

```tsx
    try {
      await fn()
      toast(ok)
      onChanged()
```

ลองทำ → สำเร็จแสดงข้อความ ok และบอกแผงให้โหลดใหม่

**บรรทัด 48–50**

```tsx
    } catch (e) {
      toast(e instanceof Error ? e.message : 'ทำรายการไม่สำเร็จ', 'err')
    }
```

ถ้าพลาด (เช่น ไม่มีสิทธิ์) แสดงข้อความผิดพลาดสีแดง

**บรรทัด 51**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 53**

```tsx
  const isAdmin = perm.canApprove()
```

เป็น Admin / Super Admin ไหม (ยืนยันงานได้)

**บรรทัด 54**

```tsx
  const s = record.status
```

สถานะปัจจุบันของงาน

**บรรทัด 55**

```tsx
  const closed = s === 'เสร็จสิ้น' || s === 'ยกเลิก'
```

งานปิดแล้วไหม (เสร็จสิ้น หรือ ยกเลิก)

**บรรทัด 57**

```tsx
  /** Delete (Admin) */
```

คอมเมนต์

**บรรทัด 58**

```tsx
  async function handleDelete() {
```

ฟังก์ชัน handleDelete (เรียกเมื่อกดยืนยันในหน้าต่าง)

**บรรทัด 59**

```tsx
    setConfirmDelete(false)
```

ปิดหน้าต่างยืนยัน

**บรรทัด 60**

```tsx
    await deleteRecord(record.id)
```

สั่งลบ (รอให้เสร็จ)

**บรรทัด 61**

```tsx
    toast('ลบรายการแล้ว')
```

แสดงข้อความ "ลบรายการแล้ว"

**บรรทัด 62**

```tsx
    onDeleted()
```

บอกแผงว่าลบแล้ว

**บรรทัด 63**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 65**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 66**

```tsx
    <>
```

กลุ่มเปล่า

**บรรทัด 67**

```tsx
      <div className="split">
```

ปุ่มแบบสองส่วน (ข้อความ + ลูกศร)

**บรรทัด 68**

```tsx
        <span className="split-l">More</span>
```

ข้อความ More

**บรรทัด 69–76**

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

**บรรทัด 77**

```tsx
      </div>
```

ปิดปุ่มสองส่วน

**บรรทัด 78**

```tsx
      <PopupMenu anchor={anchor} onClose={() => setAnchor(null)}>
```

เมนูเด้ง

**บรรทัด 79**

```tsx
        <MenuItem label="Print" onClick={handlePrint} />
```

รายการ Print

**บรรทัด 80**

```tsx
        <MenuItem label="Export (.json)" onClick={handleExport} />
```

รายการ Export (.json)

**บรรทัด 81**

```tsx
        {/* ช่าง: ส่งงานให้ Admin ยืนยัน */}
```

คอมเมนต์: เมนูของช่าง

**บรรทัด 82–84**

```tsx
        {perm.canEdit() && !isAdmin && !closed && s !== 'รอการยืนยัน' && (
          <MenuItem label="ส่งงาน (รอการยืนยัน)" onClick={() => run(() => submitForConfirmation(record.id), 'ส่งงานแล้ว — รอ Admin ยืนยัน')} />
        )}
```

ช่าง (แก้ไขได้ แต่ไม่ใช่ Admin) และงานยังไม่ปิด ยังไม่ได้ส่ง → แสดง "ส่งงาน (รอการยืนยัน)"

**บรรทัด 85**

```tsx
        {/* Admin: ยืนยัน / ส่งกลับ งานที่ช่างส่งมา */}
```

คอมเมนต์: เมนูของ Admin สำหรับงานที่ช่างส่งมา

**บรรทัด 86–91**

```tsx
        {isAdmin && s === 'รอการยืนยัน' && (
          <>
            <MenuItem label="ยืนยันงาน (เสร็จสิ้น)" onClick={() => run(() => confirmRecord(record.id), 'ยืนยันงานแล้ว — สถานะ เสร็จสิ้น')} />
            <MenuItem label="ส่งกลับให้ช่างแก้ไข" onClick={() => run(() => rejectRecord(record.id), 'ส่งกลับแล้ว — สถานะ กำลังดำเนินการ')} />
          </>
        )}
```

Admin และงาน รอการยืนยัน → แสดง "ยืนยันงาน (เสร็จสิ้น)" และ "ส่งกลับให้ช่างแก้ไข"

**บรรทัด 92**

```tsx
        {/* Admin: ปิดงานเองได้ทันที */}
```

คอมเมนต์

**บรรทัด 93–95**

```tsx
        {isAdmin && !closed && s !== 'รอการยืนยัน' && (
          <MenuItem label="Mark as Completed" onClick={() => run(() => markCompleted(record.id), 'เปลี่ยนสถานะเป็น เสร็จสิ้น')} />
        )}
```

Admin และงานยังไม่ปิด ไม่ได้รอการยืนยัน → แสดง Mark as Completed (ปิดงานได้ทันที)

**บรรทัด 96**

```tsx
        {perm.canDelete() && <MenuItem label="Delete this record" danger onClick={() => setConfirmDelete(true)} />}
```

รายการ Delete this record (สีแดง) — แสดงเฉพาะคนที่ลบได้ กดแล้วเปิดหน้าต่างยืนยัน

**บรรทัด 97**

```tsx
      </PopupMenu>
```

ปิดเมนู

**บรรทัด 98–105**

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

**บรรทัด 106–108**

```tsx
    </>
  )
}
```

ปิดกลุ่ม ปิดการส่งคืน และปิดชิ้นส่วน
