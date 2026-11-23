# `frontend/src/components/calendar/DayPopup.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/calendar/DayPopup.tsx`](../../../../../../../frontend/src/components/calendar/DayPopup.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

กล่องรายการงานในวันที่กดจากปฏิทิน — แต่ละงานแสดงอุปกรณ์ หมวด สถานะ Model/S/N บริการ ตำแหน่ง และปุ่ม "เปิดรายละเอียด"

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (18 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 19**

```tsx
import type { RecordSummary } from '../../types/record'
```

ดึงนิยาม Request แบบย่อ

**บรรทัด 20**

```tsx
import { fmtDate } from '../../utils/date'
```

ดึงตัวจัดรูปแบบวันที่

**บรรทัด 21**

```tsx
import { catLabel, devLabel } from '../../utils/labels'
```

ดึงตัวช่วยหาชื่อหมวดและชื่ออุปกรณ์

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

**บรรทัด 24**

```tsx
import StatusBadge from '../ui/StatusBadge'
```

ดึงป้ายสถานะ

**บรรทัด 26**

```tsx
type DayPopupProps = {
```

เริ่มบอกค่าที่รับ

**บรรทัด 27–28**

```tsx
  /** YYYY-MM-DD (null = ปิด) */
  date: string | null
```

date — วันที่ที่เลือก (null = ปิดกล่อง)

**บรรทัด 29**

```tsx
  items: RecordSummary[]
```

items — รายการงานในวันนั้น

**บรรทัด 30**

```tsx
  onOpenRecord: (item: RecordSummary) => void
```

onOpenRecord — ทำอะไรเมื่อกดเปิดรายละเอียด

**บรรทัด 31**

```tsx
  onClose: () => void
```

onClose — ทำอะไรเมื่อปิด

**บรรทัด 32**

```tsx
}
```

ปิดรายการ

**บรรทัด 34**

```tsx
/** ป๊อปอัพรายการในวัน: Request / อุปกรณ์ / Model, S/N -> "เปิดรายละเอียด" */
```

คอมเมนต์

**บรรทัด 35**

```tsx
export default function DayPopup({ date, items, onOpenRecord, onClose }: DayPopupProps) {
```

ประกาศชิ้นส่วน DayPopup

**บรรทัด 36**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 37**

```tsx
    <Modal open={!!date} wide title={`ตรวจสอบวันที่ ${fmtDate(date ?? '')}`} onClose={onClose} className="day-modal">
```

หน้าต่างกลางจอแบบกว้าง เปิดเมื่อมีวันที่ หัวเรื่อง "ตรวจสอบวันที่ วว-ดด-ปปปป"

**บรรทัด 38**

```tsx
      <div className="day-list">
```

กล่องรายการ

**บรรทัด 39**

```tsx
        {items.map((r) => (
```

วนทุกงาน

**บรรทัด 40**

```tsx
          <div key={r.id} className="day-item">
```

กล่องงาน 1 งาน

**บรรทัด 41**

```tsx
            <div className="day-item-top">
```

แถวบน

**บรรทัด 42–45**

```tsx
              <div>
                <div className="day-dev">{devLabel(r.device)}</div>
                <div className="day-cat">{catLabel(r.device.cat)}</div>
              </div>
```

ชื่ออุปกรณ์ และชื่อหมวด

**บรรทัด 46**

```tsx
              <StatusBadge status={r.status} />
```

ป้ายสถานะ

**บรรทัด 47**

```tsx
            </div>
```

ปิดแถวบน

**บรรทัด 48**

```tsx
            {/* แถว Detail (Model / S/N) แสดงเฉพาะอุปกรณ์ที่มี Detail ตามแบบ */}
```

คอมเมนต์

**บรรทัด 49–55**

```tsx
            {r.device.hasDetail && (
              <div className="day-detail">
                <span>Detail</span>
                <b>Model : {r.device.model || '----'}</b>
                <b>S/N : {r.device.sn || '----'}</b>
              </div>
            )}
```

ถ้าอุปกรณ์มี Detail แสดง Model และ S/N (ไม่มีค่าแสดง ----)

**บรรทัด 56–59**

```tsx
            <div className="day-line">
              <span>Request</span>
              {r.service || '—'}
            </div>
```

บรรทัด Request: บริการ (ไม่มีแสดง —)

**บรรทัด 60–63**

```tsx
            <div className="day-line">
              <span>Location</span>
              {r.location || '—'}
            </div>
```

บรรทัด Location: ตำแหน่ง (ไม่มีแสดง —)

**บรรทัด 64–68**

```tsx
            <div className="day-actions">
              <Button variant="primary small" onClick={() => onOpenRecord(r)}>
                เปิดรายละเอียด
              </Button>
            </div>
```

ปุ่ม "เปิดรายละเอียด" กดแล้วส่งงานนี้ให้ onOpenRecord

**บรรทัด 69–70**

```tsx
          </div>
        ))}
```

ปิดกล่องงานและปิดการวน

**บรรทัด 71–74**

```tsx
      </div>
    </Modal>
  )
}
```

ปิดกล่องรายการ ปิดหน้าต่าง ปิดการส่งคืน และปิดชิ้นส่วน
