# `frontend/src/components/detail/DetailPanel.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/detail/DetailPanel.tsx`](../../../../../../../frontend/src/components/detail/DetailPanel.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

แผงรายละเอียดที่เลื่อนออกมาด้านขวาเมื่อกดอุปกรณ์หรือ Request — เป็น "ศูนย์กลาง" ของแผง:
โหลดข้อมูลอุปกรณ์ + Request + แบบฟอร์มตรวจ แล้วแบ่งแสดงเป็นส่วน ๆ (Request → Inspection → Service Person → Customer → Report)
และเป็นคนบันทึกเมื่อส่วนใดกด Save

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (27 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 28**

```tsx
import { useState } from 'react'
```

ดึง useState (เก็บค่า)

**บรรทัด 29**

```tsx
import { useQuery, useQueryClient } from '@tanstack/react-query'
```

ดึงตัวโหลดข้อมูล (useQuery) และตัวสั่งโหลดใหม่ (useQueryClient)

**บรรทัด 30**

```tsx
import { getEquipment, getInspectionForm, updateEquipment } from '../../api/equipment.api'
```

ดึงฟังก์ชันอุปกรณ์: ดูอุปกรณ์, ดูแบบฟอร์มตรวจ, แก้อุปกรณ์

**บรรทัด 31**

```tsx
import { queryKeys } from '../../api/query-keys'
```

ดึงชื่อเรียกกลางของข้อมูล

**บรรทัด 32**

```tsx
import { createRecord, getNearestRecord, getRecord, updateRecordSection } from '../../api/inspections.api'
```

ดึงฟังก์ชัน Request: สร้าง, หารายการใกล้วันนี้, ดูรายการ, บันทึกทีละส่วน

**บรรทัด 33**

```tsx
import { useAuth } from '../../hooks/useAuth'
```

ดึงทางลัดถามว่าใครล็อกอินอยู่

**บรรทัด 34**

```tsx
import { usePermission } from '../../hooks/usePermission'
```

ดึงตารางสิทธิ์

**บรรทัด 35**

```tsx
import { toast } from '../../hooks/useToast'
```

ดึงฟังก์ชันแสดงข้อความแจ้งเตือนชั่วคราว

**บรรทัด 36**

```tsx
import type { RecordSection } from '../../types/record'
```

ดึงชื่อส่วนที่แก้ได้

**บรรทัด 37**

```tsx
import { todayStr } from '../../utils/date'
```

ดึงตัวช่วย "วันนี้"

**บรรทัด 38**

```tsx
import { catLabel, devLabel, fullName } from '../../utils/labels'
```

ดึงตัวช่วยชื่อหมวด ชื่ออุปกรณ์ ชื่อ-นามสกุล

**บรรทัด 39**

```tsx
import CalendarModal from '../calendar/CalendarModal'
```

ดึงปฏิทิน

**บรรทัด 40**

```tsx
import EmptyState from '../common/EmptyState'
```

ดึงข้อความกลางกล่อง (ไม่มีข้อมูล/กำลังโหลด)

**บรรทัด 41**

```tsx
import Button from '../ui/Button'
```

ดึงปุ่ม

**บรรทัด 42**

```tsx
import DetailHeader from './DetailHeader'
```

ดึงหัวแผง

**บรรทัด 43**

```tsx
import SlidePanel from './SlidePanel'
```

ดึงกรอบแผงที่เลื่อนออกจากขวา

**บรรทัด 44–47**

```tsx
import InspectionSection from './sections/InspectionSection'
import PersonSection from './sections/PersonSection'
import ReportSection from './sections/ReportSection'
import RequestSection, { type RequestPatch } from './sections/RequestSection'
```

ดึงส่วนต่าง ๆ ของแผง: Inspection, Person (ผู้ลงนาม), Report, Request (พร้อมนิยามข้อมูลที่ส่วน Request ส่งมาตอน Save)

**บรรทัด 49**

```tsx
type DetailPanelProps = {
```

เริ่มบอกค่าที่รับ

**บรรทัด 50**

```tsx
  deviceId: string
```

deviceId — อุปกรณ์ที่เปิด

**บรรทัด 51–52**

```tsx
  /** ไม่ระบุ = เปิดรายการที่ใกล้วันนี้ที่สุดของอุปกรณ์ */
  recordId?: string
```

recordId — Request ที่เปิด (ไม่ระบุ = เปิดรายการที่วันที่ใกล้วันนี้ที่สุด)

**บรรทัด 53–54**

```tsx
  /** เปลี่ยนรายการที่แสดง (เลือกจากปฏิทิน / Duplicate / สร้างใหม่ / ลบ) */
  onSelectRecord: (recordId: string | null) => void
```

onSelectRecord — เปลี่ยนไปเปิดรายการอื่น

**บรรทัด 55**

```tsx
  onClose: () => void
```

onClose — ปิดแผง

**บรรทัด 56**

```tsx
}
```

ปิดรายการ

**บรรทัด 58**

```tsx
/** หน้ารายละเอียดอุปกรณ์: Request -> (Inspection) -> Service Person -> Customer -> Report */
```

คอมเมนต์

**บรรทัด 59**

```tsx
export default function DetailPanel({ deviceId, recordId, onSelectRecord, onClose }: DetailPanelProps) {
```

ประกาศชิ้นส่วน DetailPanel

**บรรทัด 60**

```tsx
  const qc = useQueryClient()
```

หยิบตัวสั่งโหลดข้อมูลใหม่

**บรรทัด 61**

```tsx
  const { user } = useAuth()
```

หยิบผู้ใช้ที่ล็อกอินอยู่

**บรรทัด 62**

```tsx
  const canEdit = usePermission().canEdit()
```

แก้ไขได้ไหม (ตามสิทธิ์)

**บรรทัด 63**

```tsx
  const [calendarOpen, setCalendarOpen] = useState(false)
```

ปฏิทินเปิดอยู่ไหม

**บรรทัด 65–68**

```tsx
  const { data: device, isLoading: loadingDevice } = useQuery({
    queryKey: [...queryKeys.equipment, deviceId],
    queryFn: () => getEquipment(deviceId),
  })
```

โหลดข้อมูลอุปกรณ์

**บรรทัด 70**

```tsx
  /** โหลดรายการ */
```

คอมเมนต์

**บรรทัด 71–74**

```tsx
  const { data: record, isLoading: loadingRecord } = useQuery({
    queryKey: [...queryKeys.records, recordId ?? `nearest:${deviceId}`],
    queryFn: () => (recordId ? getRecord(recordId) : getNearestRecord(deviceId)),
  })
```

โหลด Request: ถ้าระบุรหัสโหลดรายการนั้น ไม่งั้นหารายการที่ใกล้วันนี้ที่สุด

**บรรทัด 76–80**

```tsx
  const { data: form = [] } = useQuery({
    queryKey: [...queryKeys.inspectionForms, device?.form],
    queryFn: () => getInspectionForm(device!.form),
    enabled: !!device && device.form !== 'std',
  })
```

โหลดแบบฟอร์มตรวจไฟฟ้า — เฉพาะอุปกรณ์ที่ไม่ใช่แบบมาตรฐาน (std) และต้องโหลดอุปกรณ์เสร็จก่อน

**บรรทัด 82**

```tsx
  /** โหลดข้อมูลแผงใหม่ (หลังแก้ไข/อัปโหลด) */
```

คอมเมนต์

**บรรทัด 83–88**

```tsx
  const reload = () => {
    qc.invalidateQueries({ queryKey: queryKeys.records })
    qc.invalidateQueries({ queryKey: queryKeys.equipment })
    qc.invalidateQueries({ queryKey: queryKeys.calendar })
    qc.invalidateQueries({ queryKey: queryKeys.notifications })
  }
```

ฟังก์ชัน reload: สั่งให้ข้อมูล Request, อุปกรณ์, ปฏิทิน, แจ้งเตือน โหลดใหม่ (เพราะการแก้ไขอาจกระทบทุกอย่าง)

**บรรทัด 90**

```tsx
  /** บันทึกส่วนที่แก้ไข */
```

คอมเมนต์

**บรรทัด 91**

```tsx
  async function saveSection(section: RecordSection, data: unknown) {
```

ฟังก์ชัน saveSection รับชื่อส่วนและข้อมูลใหม่

**บรรทัด 92**

```tsx
    if (!record) return
```

ถ้ายังไม่มี Request ไม่ต้องทำ

**บรรทัด 93**

```tsx
    try {
```

เริ่มลองทำ (ถ้าพลาดไปที่บรรทัด 76)

**บรรทัด 94**

```tsx
      if (section === 'request') {
```

ถ้าเป็นส่วน Request...

**บรรทัด 95**

```tsx
        const { device: dev, ...patch } = data as RequestPatch
```

แยกข้อมูลอุปกรณ์ (Model/S/N) ออกจากข้อมูล Request

**บรรทัด 96**

```tsx
        if (dev) await updateEquipment(deviceId, dev)
```

ถ้ามีการแก้ข้อมูลอุปกรณ์ บันทึกที่อุปกรณ์

**บรรทัด 97**

```tsx
        await updateRecordSection(record.id, section, patch)
```

บันทึกส่วนที่เหลือที่ Request

**บรรทัด 98–100**

```tsx
      } else {
        await updateRecordSection(record.id, section, data)
      }
```

...ส่วนอื่น บันทึกที่ Request ตรง ๆ

**บรรทัด 101**

```tsx
      toast('บันทึกข้อมูลแล้ว')
```

แสดงข้อความ "บันทึกข้อมูลแล้ว"

**บรรทัด 102**

```tsx
      reload()
```

สั่งโหลดข้อมูลใหม่

**บรรทัด 103–104**

```tsx
    } catch (e) {
      toast('บันทึกไม่สำเร็จ', 'err')
```

ถ้าพลาด แสดงข้อความสีแดง "บันทึกไม่สำเร็จ"

**บรรทัด 105**

```tsx
      throw e
```

ส่งข้อผิดพลาดต่อ ให้ส่วนที่กด Save รู้ว่ายังไม่สำเร็จ (จะไม่ปิดโหมดแก้ไข)

**บรรทัด 106–107**

```tsx
    }
  }
```

ปิด

**บรรทัด 109**

```tsx
  /** สร้างรายการวันนี้ (อุปกรณ์ที่ยังไม่มีรายการ) */
```

คอมเมนต์

**บรรทัด 110**

```tsx
  async function createToday() {
```

ฟังก์ชัน createToday — สร้าง Request วันนี้ให้อุปกรณ์ที่ยังไม่มีรายการ

**บรรทัด 111**

```tsx
    const id = await createRecord({ deviceId, date: todayStr() })
```

สร้างรายการใหม่ (อุปกรณ์นี้ + วันนี้)

**บรรทัด 112**

```tsx
    reload()
```

สั่งโหลดข้อมูลใหม่

**บรรทัด 113**

```tsx
    if (id) onSelectRecord(id)
```

ถ้าได้รหัสรายการใหม่ เปิดรายการนั้น

**บรรทัด 114**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 116**

```tsx
  const r = record ?? null
```

r = Request (ถ้าไม่มีเป็น null)

**บรรทัด 117**

```tsx
  const d = device ?? null
```

d = อุปกรณ์ (ถ้าไม่มีเป็น null)

**บรรทัด 118**

```tsx
  const loading = loadingDevice || loadingRecord
```

กำลังโหลดอยู่ไหม (อุปกรณ์หรือ Request ยังโหลดไม่เสร็จ)

**บรรทัด 120**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 121–125**

```tsx
    <SlidePanel
      open
      onClose={onClose}
      head={<DetailHeader record={r} device={d} onOpenCalendar={() => setCalendarOpen(true)} onSelectRecord={onSelectRecord} onChanged={reload} />}
    >
```

กรอบแผงด้านขวา (เปิดอยู่เสมอ) กดปิดแล้วเรียก onClose และใส่หัวแผง (วันที่ ปุ่มปฏิทิน Duplicate More)

**บรรทัด 126–130**

```tsx
      {d && (
        <div className="p-devname">
          {catLabel(d.cat)} · {devLabel(d)}
        </div>
      )}
```

ถ้ามีอุปกรณ์ แสดงบรรทัด "หมวด · ชื่ออุปกรณ์"

**บรรทัด 131–132**

```tsx
      {loading ? (
        <EmptyState message="กำลังโหลด..." />
```

ถ้ากำลังโหลด แสดง "กำลังโหลด..."

**บรรทัด 133–134**

```tsx
      ) : !d ? (
        <EmptyState message="ไม่พบข้อมูลอุปกรณ์" />
```

ถ้าไม่พบอุปกรณ์ แสดง "ไม่พบข้อมูลอุปกรณ์"

**บรรทัด 135–142**

```tsx
      ) : !r ? (
        <EmptyState message="ยังไม่มีรายการสำหรับอุปกรณ์นี้">
          {canEdit && (
            <Button variant="primary" icon="plus" onClick={createToday}>
              สร้างรายการวันนี้
            </Button>
          )}
        </EmptyState>
```

ถ้าอุปกรณ์ยังไม่มี Request แสดง "ยังไม่มีรายการสำหรับอุปกรณ์นี้" และถ้ามีสิทธิ์แก้ แสดงปุ่ม "สร้างรายการวันนี้"

**บรรทัด 143–144**

```tsx
      ) : (
        <>
```

ไม่งั้น (มีครบ) แสดงส่วนต่าง ๆ

**บรรทัด 145**

```tsx
          <RequestSection key={`req-${r.id}`} record={r} device={d} canEdit={canEdit} onSave={(v) => saveSection('request', v)} />
```

ส่วน Request — key ผูกกับรหัสรายการ ทำให้เปลี่ยนรายการแล้วส่วนนี้เริ่มใหม่ (ล้างโหมดแก้ไขเก่า)

**บรรทัด 146–148**

```tsx
          {d.form !== 'std' && (
            <InspectionSection key={`ins-${r.id}`} form={form} value={r.inspection} canEdit={canEdit} onSave={(v) => saveSection('inspection', v)} />
          )}
```

ส่วน Inspection (แบบฟอร์มตรวจไฟฟ้า) แสดงเฉพาะอุปกรณ์ที่ไม่ใช่แบบมาตรฐาน

**บรรทัด 149–156**

```tsx
          <PersonSection
            key={`svc-${r.id}`}
            title="Service Person"
            value={r.servicePerson}
            canEdit={canEdit}
            defaults={user?.role === 'TECHNICIAN' ? { company: user.company, name: fullName(user) } : undefined}
            onSave={(v) => saveSection('service', v)}
          />
```

ส่วน Service Person (ผู้ลงนามฝั่งช่าง) — ถ้าผู้ใช้เป็นช่าง ตอนกด Edit จะเติมบริษัทและชื่อของตัวเองให้อัตโนมัติ

**บรรทัด 157**

```tsx
          <PersonSection key={`cus-${r.id}`} title="Customer" value={r.customer} canEdit={canEdit} onSave={(v) => saveSection('customer', v)} />
```

ส่วน Customer (ผู้ลงนามฝั่งลูกค้า)

**บรรทัด 158**

```tsx
          <ReportSection record={r} canEdit={canEdit} onChanged={reload} />
```

ส่วน Report (รูปและเอกสาร)

**บรรทัด 159–160**

```tsx
        </>
      )}
```

ปิดกลุ่มและปิดเงื่อนไข

**บรรทัด 162–172**

```tsx
      {d && calendarOpen && (
        <CalendarModal
          open
          onClose={() => setCalendarOpen(false)}
          title="ปฏิทินอุปกรณ์"
          label={`${catLabel(d.cat)} · ${devLabel(d)}`}
          deviceId={d.id}
          startDate={r?.date}
          onOpenRecord={(item) => onSelectRecord(item.id)}
        />
      )}
```

ถ้าเปิดปฏิทิน: แสดงปฏิทินของอุปกรณ์นี้ เริ่มที่เดือนของ Request ที่เปิดอยู่ กดเปิดงานในปฏิทินแล้วเปลี่ยนไปเปิดงานนั้น

**บรรทัด 173–175**

```tsx
    </SlidePanel>
  )
}
```

ปิดกรอบแผง ปิดการส่งคืน และปิดชิ้นส่วน
