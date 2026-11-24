# `frontend/src/components/calendar/DayPopup.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/calendar/`](README.md) · ไฟล์จริง: [`frontend/src/components/calendar/DayPopup.tsx`](../../../../../../frontend/src/components/calendar/DayPopup.tsx)

## ไฟล์นี้ทำอะไร

กล่องรายการงานในวันที่กดจากปฏิทิน — แต่ละงานแสดงอุปกรณ์ หมวด สถานะ Model/S/N บริการ ตำแหน่ง และปุ่ม "เปิดรายละเอียด"

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/components/ui/Button.tsx`](../ui/Button.tsx.md)
- [`frontend/src/components/ui/Modal.tsx`](../ui/Modal.tsx.md)
- [`frontend/src/components/ui/StatusBadge.tsx`](../ui/StatusBadge.tsx.md)
- [`frontend/src/types/record.ts`](../../types/record.ts.md)
- [`frontend/src/utils/date.ts`](../../utils/date.ts.md)
- [`frontend/src/utils/labels.ts`](../../utils/labels.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/calendar/CalendarModal.tsx`](CalendarModal.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import type { RecordSummary } from '../../types/record'
```

ดึงนิยาม Request แบบย่อ

**บรรทัด 2**

```tsx
import { fmtDate } from '../../utils/date'
```

ดึงตัวจัดรูปแบบวันที่

**บรรทัด 3**

```tsx
import { catLabel, devLabel } from '../../utils/labels'
```

ดึงตัวช่วยหาชื่อหมวดและชื่ออุปกรณ์

**บรรทัด 4**

```tsx
import Button from '../ui/Button'
```

ดึงปุ่ม

**บรรทัด 5**

```tsx
import Modal from '../ui/Modal'
```

ดึงหน้าต่างกลางจอ

**บรรทัด 6**

```tsx
import StatusBadge from '../ui/StatusBadge'
```

ดึงป้ายสถานะ

**บรรทัด 8**

```tsx
type DayPopupProps = {
```

เริ่มบอกค่าที่รับ

**บรรทัด 9–10**

```tsx
  /** YYYY-MM-DD (null = ปิด) */
  date: string | null
```

date — วันที่ที่เลือก (null = ปิดกล่อง)

**บรรทัด 11**

```tsx
  items: RecordSummary[]
```

items — รายการงานในวันนั้น

**บรรทัด 12**

```tsx
  onOpenRecord: (item: RecordSummary) => void
```

onOpenRecord — ทำอะไรเมื่อกดเปิดรายละเอียด

**บรรทัด 13**

```tsx
  onClose: () => void
```

onClose — ทำอะไรเมื่อปิด

**บรรทัด 14**

```tsx
}
```

ปิดรายการ

**บรรทัด 16**

```tsx
/** ป๊อปอัพรายการในวัน: Request / อุปกรณ์ / Model, S/N -> "เปิดรายละเอียด" */
```

คอมเมนต์

**บรรทัด 17**

```tsx
export default function DayPopup({ date, items, onOpenRecord, onClose }: DayPopupProps) {
```

ประกาศชิ้นส่วน DayPopup

**บรรทัด 18**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 19**

```tsx
    <Modal open={!!date} wide title={`ตรวจสอบวันที่ ${fmtDate(date ?? '')}`} onClose={onClose} className="day-modal">
```

หน้าต่างกลางจอแบบกว้าง เปิดเมื่อมีวันที่ หัวเรื่อง "ตรวจสอบวันที่ วว-ดด-ปปปป"

**บรรทัด 20**

```tsx
      <div className="day-list">
```

กล่องรายการ

**บรรทัด 21**

```tsx
        {items.map((r) => (
```

วนทุกงาน

**บรรทัด 22**

```tsx
          <div key={r.id} className="day-item">
```

กล่องงาน 1 งาน

**บรรทัด 23**

```tsx
            <div className="day-item-top">
```

แถวบน

**บรรทัด 24–27**

```tsx
              <div>
                <div className="day-dev">{devLabel(r.device)}</div>
                <div className="day-cat">{catLabel(r.device.cat)}</div>
              </div>
```

ชื่ออุปกรณ์ และชื่อหมวด

**บรรทัด 28**

```tsx
              <StatusBadge status={r.status} />
```

ป้ายสถานะ

**บรรทัด 29**

```tsx
            </div>
```

ปิดแถวบน

**บรรทัด 30**

```tsx
            {/* แถว Detail (Model / S/N) แสดงเฉพาะอุปกรณ์ที่มี Detail ตามแบบ */}
```

คอมเมนต์

**บรรทัด 31–37**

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

**บรรทัด 38–41**

```tsx
            <div className="day-line">
              <span>Request</span>
              {r.service || '—'}
            </div>
```

บรรทัด Request: บริการ (ไม่มีแสดง —)

**บรรทัด 42–45**

```tsx
            <div className="day-line">
              <span>Location</span>
              {r.location || '—'}
            </div>
```

บรรทัด Location: ตำแหน่ง (ไม่มีแสดง —)

**บรรทัด 46–50**

```tsx
            <div className="day-actions">
              <Button variant="primary small" onClick={() => onOpenRecord(r)}>
                เปิดรายละเอียด
              </Button>
            </div>
```

ปุ่ม "เปิดรายละเอียด" กดแล้วส่งงานนี้ให้ onOpenRecord

**บรรทัด 51–52**

```tsx
          </div>
        ))}
```

ปิดกล่องงานและปิดการวน

**บรรทัด 53–56**

```tsx
      </div>
    </Modal>
  )
}
```

ปิดกล่องรายการ ปิดหน้าต่าง ปิดการส่งคืน และปิดชิ้นส่วน
