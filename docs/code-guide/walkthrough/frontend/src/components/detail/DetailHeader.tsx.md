# `frontend/src/components/detail/DetailHeader.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/detail/DetailHeader.tsx`](../../../../../../../frontend/src/components/detail/DetailHeader.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

หัวแผงรายละเอียด: วันที่ของงาน + ปุ่มเปิดปฏิทินอุปกรณ์ + ปุ่ม Duplicate + เมนู More

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (20 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 21**

```tsx
import { useState } from 'react'
```

ดึง useState

**บรรทัด 22**

```tsx
import { usePermission } from '../../hooks/usePermission'
```

ดึงตารางสิทธิ์

**บรรทัด 23**

```tsx
import type { Device } from '../../types/device'
```

ดึงนิยามอุปกรณ์

**บรรทัด 24**

```tsx
import type { MaintenanceRecord } from '../../types/record'
```

ดึงนิยาม Request

**บรรทัด 25**

```tsx
import { fmtDate } from '../../utils/date'
```

ดึงตัวจัดรูปแบบวันที่

**บรรทัด 26**

```tsx
import Button from '../ui/Button'
```

ดึงปุ่ม

**บรรทัด 27**

```tsx
import Icon from '../ui/Icon'
```

ดึงไอคอน

**บรรทัด 28**

```tsx
import DuplicateDialog from './DuplicateDialog'
```

ดึงหน้าต่างคัดลอกงาน

**บรรทัด 29**

```tsx
import MoreMenu from './MoreMenu'
```

ดึงเมนู More

**บรรทัด 31**

```tsx
type DetailHeaderProps = {
```

เริ่มบอกค่าที่รับ

**บรรทัด 32**

```tsx
  record: MaintenanceRecord | null
```

record — Request ที่เปิด (หรือ null)

**บรรทัด 33**

```tsx
  device: Device | null
```

device — อุปกรณ์ (หรือ null)

**บรรทัด 34**

```tsx
  onOpenCalendar: () => void
```

onOpenCalendar — ทำอะไรเมื่อกดไอคอนปฏิทิน

**บรรทัด 35–36**

```tsx
  /** เปิดรายการอื่น (หลัง Duplicate) */
  onSelectRecord: (recordId: string | null) => void
```

onSelectRecord — เปิดรายการอื่น (หลังคัดลอก หรือหลังลบ)

**บรรทัด 37**

```tsx
  onChanged: () => void
```

onChanged — หลังเปลี่ยนสถานะ (ให้แผงโหลดใหม่)

**บรรทัด 38**

```tsx
}
```

ปิดรายการ

**บรรทัด 40**

```tsx
/** หัวแผง: วันที่ + ไอคอนปฏิทิน + ปุ่ม Duplicate / More */
```

คอมเมนต์

**บรรทัด 41**

```tsx
export default function DetailHeader({ record, device, onOpenCalendar, onSelectRecord, onChanged }: DetailHeaderProps) {
```

ประกาศชิ้นส่วน DetailHeader

**บรรทัด 42**

```tsx
  const perm = usePermission()
```

หยิบตารางสิทธิ์

**บรรทัด 43**

```tsx
  const [dupOpen, setDupOpen] = useState(false)
```

หน้าต่างคัดลอกเปิดอยู่ไหม

**บรรทัด 45**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 46**

```tsx
    <>
```

กลุ่มเปล่า

**บรรทัด 47**

```tsx
      <div className="p-date">
```

กล่องวันที่

**บรรทัด 48**

```tsx
        <span>{record ? fmtDate(record.date) : 'DD-MM-YYYY'}</span>
```

วันที่ของงาน (ถ้ายังไม่มีงาน แสดง DD-MM-YYYY)

**บรรทัด 49–51**

```tsx
        <button className="icon-btn" type="button" title="เปิดปฏิทินของอุปกรณ์นี้" aria-label="Open calendar" onClick={onOpenCalendar}>
          <Icon name="calendar" size={28} />
        </button>
```

ปุ่มไอคอนปฏิทิน — เปิดปฏิทินของอุปกรณ์นี้

**บรรทัด 52**

```tsx
      </div>
```

ปิดกล่องวันที่

**บรรทัด 53**

```tsx
      <div className="p-spacer" />
```

ช่องว่างยืดได้ ดันปุ่มไปทางขวา

**บรรทัด 54–58**

```tsx
      {record && perm.canEdit() && (
        <Button icon="copy" onClick={() => setDupOpen(true)}>
          Duplicate
        </Button>
      )}
```

ถ้ามีงานและมีสิทธิ์แก้ แสดงปุ่ม Duplicate กดแล้วเปิดหน้าต่างคัดลอก

**บรรทัด 59**

```tsx
      {record && device && <MoreMenu record={record} device={device} onChanged={onChanged} onDeleted={() => onSelectRecord(null)} />}
```

ถ้ามีงานและอุปกรณ์ แสดงเมนู More (ลบแล้ว → เปิดรายการ null = กลับไปรายการที่ใกล้วันนี้)

**บรรทัด 60–70**

```tsx
      {record && (
        <DuplicateDialog
          open={dupOpen}
          recordId={record.id}
          onClose={() => setDupOpen(false)}
          onDone={(id) => {
            setDupOpen(false)
            onSelectRecord(id)
          }}
        />
      )}
```

ถ้ามีงาน เตรียมหน้าต่างคัดลอก: ปิดแล้วปิดหน้าต่าง / คัดลอกเสร็จแล้วปิดหน้าต่างและเปิดรายการใหม่

**บรรทัด 71–73**

```tsx
    </>
  )
}
```

ปิดกลุ่ม ปิดการส่งคืน และปิดชิ้นส่วน
