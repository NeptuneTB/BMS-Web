# `frontend/src/components/detail/DetailHeader.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/detail/`](README.md) · ไฟล์จริง: [`frontend/src/components/detail/DetailHeader.tsx`](../../../../../../frontend/src/components/detail/DetailHeader.tsx)

## ไฟล์นี้ทำอะไร

หัวแผงรายละเอียด: วันที่ของงาน + ปุ่มเปิดปฏิทินอุปกรณ์ + ปุ่ม Duplicate + เมนู More

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/components/detail/DuplicateDialog.tsx`](DuplicateDialog.tsx.md)
- [`frontend/src/components/detail/MoreMenu.tsx`](MoreMenu.tsx.md)
- [`frontend/src/components/ui/Button.tsx`](../ui/Button.tsx.md)
- [`frontend/src/components/ui/Icon.tsx`](../ui/Icon.tsx.md)
- [`frontend/src/hooks/usePermission.ts`](../../hooks/usePermission.ts.md)
- [`frontend/src/types/device.ts`](../../types/device.ts.md)
- [`frontend/src/types/record.ts`](../../types/record.ts.md)
- [`frontend/src/utils/date.ts`](../../utils/date.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/DetailPanel.tsx`](DetailPanel.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import { useState } from 'react'
```

ดึง useState

**บรรทัด 2**

```tsx
import { usePermission } from '../../hooks/usePermission'
```

ดึงตารางสิทธิ์

**บรรทัด 3**

```tsx
import type { Device } from '../../types/device'
```

ดึงนิยามอุปกรณ์

**บรรทัด 4**

```tsx
import type { MaintenanceRecord } from '../../types/record'
```

ดึงนิยาม Request

**บรรทัด 5**

```tsx
import { fmtDate } from '../../utils/date'
```

ดึงตัวจัดรูปแบบวันที่

**บรรทัด 6**

```tsx
import Button from '../ui/Button'
```

ดึงปุ่ม

**บรรทัด 7**

```tsx
import Icon from '../ui/Icon'
```

ดึงไอคอน

**บรรทัด 8**

```tsx
import DuplicateDialog from './DuplicateDialog'
```

ดึงหน้าต่างคัดลอกงาน

**บรรทัด 9**

```tsx
import MoreMenu from './MoreMenu'
```

ดึงเมนู More

**บรรทัด 11**

```tsx
type DetailHeaderProps = {
```

เริ่มบอกค่าที่รับ

**บรรทัด 12**

```tsx
  record: MaintenanceRecord | null
```

record — Request ที่เปิด (หรือ null)

**บรรทัด 13**

```tsx
  device: Device | null
```

device — อุปกรณ์ (หรือ null)

**บรรทัด 14**

```tsx
  onOpenCalendar: () => void
```

onOpenCalendar — ทำอะไรเมื่อกดไอคอนปฏิทิน

**บรรทัด 15–16**

```tsx
  /** เปิดรายการอื่น (หลัง Duplicate) */
  onSelectRecord: (recordId: string | null) => void
```

onSelectRecord — เปิดรายการอื่น (หลังคัดลอก หรือหลังลบ)

**บรรทัด 17**

```tsx
  onChanged: () => void
```

onChanged — หลังเปลี่ยนสถานะ (ให้แผงโหลดใหม่)

**บรรทัด 18**

```tsx
}
```

ปิดรายการ

**บรรทัด 20**

```tsx
/** หัวแผง: วันที่ + ไอคอนปฏิทิน + ปุ่ม Duplicate / More */
```

คอมเมนต์

**บรรทัด 21**

```tsx
export default function DetailHeader({ record, device, onOpenCalendar, onSelectRecord, onChanged }: DetailHeaderProps) {
```

ประกาศชิ้นส่วน DetailHeader

**บรรทัด 22**

```tsx
  const perm = usePermission()
```

หยิบตารางสิทธิ์

**บรรทัด 23**

```tsx
  const [dupOpen, setDupOpen] = useState(false)
```

หน้าต่างคัดลอกเปิดอยู่ไหม

**บรรทัด 25**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 26**

```tsx
    <>
```

กลุ่มเปล่า

**บรรทัด 27**

```tsx
      <div className="p-date">
```

กล่องวันที่

**บรรทัด 28**

```tsx
        <span>{record ? fmtDate(record.date) : 'DD-MM-YYYY'}</span>
```

วันที่ของงาน (ถ้ายังไม่มีงาน แสดง DD-MM-YYYY)

**บรรทัด 29–31**

```tsx
        <button className="icon-btn" type="button" title="เปิดปฏิทินของอุปกรณ์นี้" aria-label="Open calendar" onClick={onOpenCalendar}>
          <Icon name="calendar" size={28} />
        </button>
```

ปุ่มไอคอนปฏิทิน — เปิดปฏิทินของอุปกรณ์นี้

**บรรทัด 32**

```tsx
      </div>
```

ปิดกล่องวันที่

**บรรทัด 33**

```tsx
      <div className="p-spacer" />
```

ช่องว่างยืดได้ ดันปุ่มไปทางขวา

**บรรทัด 34–38**

```tsx
      {record && perm.canEdit() && (
        <Button icon="copy" onClick={() => setDupOpen(true)}>
          Duplicate
        </Button>
      )}
```

ถ้ามีงานและมีสิทธิ์แก้ แสดงปุ่ม Duplicate กดแล้วเปิดหน้าต่างคัดลอก

**บรรทัด 39**

```tsx
      {record && device && <MoreMenu record={record} device={device} onChanged={onChanged} onDeleted={() => onSelectRecord(null)} />}
```

ถ้ามีงานและอุปกรณ์ แสดงเมนู More (ลบแล้ว → เปิดรายการ null = กลับไปรายการที่ใกล้วันนี้)

**บรรทัด 40–50**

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

**บรรทัด 51–53**

```tsx
    </>
  )
}
```

ปิดกลุ่ม ปิดการส่งคืน และปิดชิ้นส่วน
