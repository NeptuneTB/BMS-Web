# `frontend/src/components/detail/DetailPanel.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/detail/`](README.md) · ไฟล์จริง: [`frontend/src/components/detail/DetailPanel.tsx`](../../../../../../frontend/src/components/detail/DetailPanel.tsx)

## ไฟล์นี้ทำอะไร

แผงรายละเอียดที่เลื่อนออกมาด้านขวาเมื่อกดอุปกรณ์หรือ Request — เป็น "ศูนย์กลาง" ของแผง:
โหลดข้อมูลอุปกรณ์ + Request + แบบฟอร์มตรวจ แล้วแบ่งแสดงเป็นส่วน ๆ (Request → Inspection → Service Person → Customer → Report)
และเป็นคนบันทึกเมื่อส่วนใดกด Save

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/api/equipment.api.ts`](../../api/equipment.api.ts.md)
- [`frontend/src/api/inspections.api.ts`](../../api/inspections.api.ts.md)
- [`frontend/src/api/query-keys.ts`](../../api/query-keys.ts.md)
- [`frontend/src/components/calendar/CalendarModal.tsx`](../calendar/CalendarModal.tsx.md)
- [`frontend/src/components/common/EmptyState.tsx`](../common/EmptyState.tsx.md)
- [`frontend/src/components/detail/DetailHeader.tsx`](DetailHeader.tsx.md)
- [`frontend/src/components/detail/SlidePanel.tsx`](SlidePanel.tsx.md)
- [`frontend/src/components/detail/sections/InspectionSection.tsx`](sections/InspectionSection.tsx.md)
- [`frontend/src/components/detail/sections/PersonSection.tsx`](sections/PersonSection.tsx.md)
- [`frontend/src/components/detail/sections/ReportSection.tsx`](sections/ReportSection.tsx.md)
- [`frontend/src/components/detail/sections/RequestSection.tsx`](sections/RequestSection.tsx.md)
- [`frontend/src/components/ui/Button.tsx`](../ui/Button.tsx.md)
- [`frontend/src/hooks/useAuth.ts`](../../hooks/useAuth.ts.md)
- [`frontend/src/hooks/usePermission.ts`](../../hooks/usePermission.ts.md)
- [`frontend/src/hooks/useToast.ts`](../../hooks/useToast.ts.md)
- [`frontend/src/types/record.ts`](../../types/record.ts.md)
- [`frontend/src/utils/date.ts`](../../utils/date.ts.md)
- [`frontend/src/utils/labels.ts`](../../utils/labels.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/pages/category/CategoryPage.tsx`](../../pages/category/CategoryPage.tsx.md)
- [`frontend/src/pages/my-request/index.tsx`](../../pages/my-request/index.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import { useState } from 'react'
```

ดึง useState (เก็บค่า)

**บรรทัด 2**

```tsx
import { useQuery, useQueryClient } from '@tanstack/react-query'
```

ดึงตัวโหลดข้อมูล (useQuery) และตัวสั่งโหลดใหม่ (useQueryClient)

**บรรทัด 3**

```tsx
import { getEquipment, getInspectionForm, updateEquipment } from '../../api/equipment.api'
```

ดึงฟังก์ชันอุปกรณ์: ดูอุปกรณ์, ดูแบบฟอร์มตรวจ, แก้อุปกรณ์

**บรรทัด 4**

```tsx
import { queryKeys } from '../../api/query-keys'
```

ดึงชื่อเรียกกลางของข้อมูล

**บรรทัด 5**

```tsx
import { createRecord, getNearestRecord, getRecord, updateRecordSection } from '../../api/inspections.api'
```

ดึงฟังก์ชัน Request: สร้าง, หารายการใกล้วันนี้, ดูรายการ, บันทึกทีละส่วน

**บรรทัด 6**

```tsx
import { useAuth } from '../../hooks/useAuth'
```

ดึงทางลัดถามว่าใครล็อกอินอยู่

**บรรทัด 7**

```tsx
import { usePermission } from '../../hooks/usePermission'
```

ดึงตารางสิทธิ์

**บรรทัด 8**

```tsx
import { toast } from '../../hooks/useToast'
```

ดึงฟังก์ชันแสดงข้อความแจ้งเตือนชั่วคราว

**บรรทัด 9**

```tsx
import type { RecordSection } from '../../types/record'
```

ดึงชื่อส่วนที่แก้ได้

**บรรทัด 10**

```tsx
import { todayStr } from '../../utils/date'
```

ดึงตัวช่วย "วันนี้"

**บรรทัด 11**

```tsx
import { catLabel, devLabel, fullName } from '../../utils/labels'
```

ดึงตัวช่วยชื่อหมวด ชื่ออุปกรณ์ ชื่อ-นามสกุล

**บรรทัด 12**

```tsx
import CalendarModal from '../calendar/CalendarModal'
```

ดึงปฏิทิน

**บรรทัด 13**

```tsx
import EmptyState from '../common/EmptyState'
```

ดึงข้อความกลางกล่อง (ไม่มีข้อมูล/กำลังโหลด)

**บรรทัด 14**

```tsx
import Button from '../ui/Button'
```

ดึงปุ่ม

**บรรทัด 15**

```tsx
import DetailHeader from './DetailHeader'
```

ดึงหัวแผง

**บรรทัด 16**

```tsx
import SlidePanel from './SlidePanel'
```

ดึงกรอบแผงที่เลื่อนออกจากขวา

**บรรทัด 17–20**

```tsx
import InspectionSection from './sections/InspectionSection'
import PersonSection from './sections/PersonSection'
import ReportSection from './sections/ReportSection'
import RequestSection, { type RequestPatch } from './sections/RequestSection'
```

ดึงส่วนต่าง ๆ ของแผง: Inspection, Person (ผู้ลงนาม), Report, Request (พร้อมนิยามข้อมูลที่ส่วน Request ส่งมาตอน Save)

**บรรทัด 22**

```tsx
type DetailPanelProps = {
```

เริ่มบอกค่าที่รับ

**บรรทัด 23**

```tsx
  deviceId: string
```

deviceId — อุปกรณ์ที่เปิด

**บรรทัด 24–25**

```tsx
  /** ไม่ระบุ = เปิดรายการที่ใกล้วันนี้ที่สุดของอุปกรณ์ */
  recordId?: string
```

recordId — Request ที่เปิด (ไม่ระบุ = เปิดรายการที่วันที่ใกล้วันนี้ที่สุด)

**บรรทัด 26–27**

```tsx
  /** เปลี่ยนรายการที่แสดง (เลือกจากปฏิทิน / Duplicate / สร้างใหม่ / ลบ) */
  onSelectRecord: (recordId: string | null) => void
```

onSelectRecord — เปลี่ยนไปเปิดรายการอื่น

**บรรทัด 28**

```tsx
  onClose: () => void
```

onClose — ปิดแผง

**บรรทัด 29**

```tsx
}
```

ปิดรายการ

**บรรทัด 31**

```tsx
/** หน้ารายละเอียดอุปกรณ์: Request -> (Inspection) -> Service Person -> Customer -> Report */
```

คอมเมนต์

**บรรทัด 32**

```tsx
export default function DetailPanel({ deviceId, recordId, onSelectRecord, onClose }: DetailPanelProps) {
```

ประกาศชิ้นส่วน DetailPanel

**บรรทัด 33**

```tsx
  const qc = useQueryClient()
```

หยิบตัวสั่งโหลดข้อมูลใหม่

**บรรทัด 34**

```tsx
  const { user } = useAuth()
```

หยิบผู้ใช้ที่ล็อกอินอยู่

**บรรทัด 35**

```tsx
  const perm = usePermission()
```

หยิบตารางสิทธิ์

**บรรทัด 36**

```tsx
  const canEdit = perm.canEdit()
```

แก้ไขได้ไหม (ตามสิทธิ์)

**บรรทัด 37**

```tsx
  const canApprove = perm.canApprove()
```

เป็น Admin / Super Admin ไหม (ยืนยันงาน และตั้งสถานะ เสร็จสิ้น ได้)

**บรรทัด 38**

```tsx
  const [calendarOpen, setCalendarOpen] = useState(false)
```

ปฏิทินเปิดอยู่ไหม

**บรรทัด 40–43**

```tsx
  const { data: device, isLoading: loadingDevice } = useQuery({
    queryKey: [...queryKeys.equipment, deviceId],
    queryFn: () => getEquipment(deviceId),
  })
```

โหลดข้อมูลอุปกรณ์

**บรรทัด 45**

```tsx
  /** โหลดรายการ */
```

คอมเมนต์

**บรรทัด 46–49**

```tsx
  const { data: record, isLoading: loadingRecord } = useQuery({
    queryKey: [...queryKeys.records, recordId ?? `nearest:${deviceId}`],
    queryFn: () => (recordId ? getRecord(recordId) : getNearestRecord(deviceId)),
  })
```

โหลด Request: ถ้าระบุรหัสโหลดรายการนั้น ไม่งั้นหารายการที่ใกล้วันนี้ที่สุด

**บรรทัด 51–55**

```tsx
  const { data: form = [] } = useQuery({
    queryKey: [...queryKeys.inspectionForms, device?.form],
    queryFn: () => getInspectionForm(device!.form),
    enabled: !!device && device.form !== 'std',
  })
```

โหลดแบบฟอร์มตรวจไฟฟ้า — เฉพาะอุปกรณ์ที่ไม่ใช่แบบมาตรฐาน (std) และต้องโหลดอุปกรณ์เสร็จก่อน

**บรรทัด 57**

```tsx
  /** โหลดข้อมูลแผงใหม่ (หลังแก้ไข/อัปโหลด) */
```

คอมเมนต์

**บรรทัด 58–63**

```tsx
  const reload = () => {
    qc.invalidateQueries({ queryKey: queryKeys.records })
    qc.invalidateQueries({ queryKey: queryKeys.equipment })
    qc.invalidateQueries({ queryKey: queryKeys.calendar })
    qc.invalidateQueries({ queryKey: queryKeys.notifications })
  }
```

ฟังก์ชัน reload: สั่งให้ข้อมูล Request, อุปกรณ์, ปฏิทิน, แจ้งเตือน โหลดใหม่ (เพราะการแก้ไขอาจกระทบทุกอย่าง)

**บรรทัด 65**

```tsx
  /** บันทึกส่วนที่แก้ไข */
```

คอมเมนต์

**บรรทัด 66**

```tsx
  async function saveSection(section: RecordSection, data: unknown) {
```

ฟังก์ชัน saveSection รับชื่อส่วนและข้อมูลใหม่

**บรรทัด 67**

```tsx
    if (!record) return
```

ถ้ายังไม่มี Request ไม่ต้องทำ

**บรรทัด 68**

```tsx
    try {
```

เริ่มลองทำ (ถ้าพลาดไปที่บรรทัด 76)

**บรรทัด 69**

```tsx
      if (section === 'request') {
```

ถ้าเป็นส่วน Request...

**บรรทัด 70**

```tsx
        const { device: dev, ...patch } = data as RequestPatch
```

แยกข้อมูลอุปกรณ์ (Model/S/N) ออกจากข้อมูล Request

**บรรทัด 71**

```tsx
        if (dev) await updateEquipment(deviceId, dev)
```

ถ้ามีการแก้ข้อมูลอุปกรณ์ บันทึกที่อุปกรณ์

**บรรทัด 72**

```tsx
        await updateRecordSection(record.id, section, patch)
```

บันทึกส่วนที่เหลือที่ Request

**บรรทัด 73–75**

```tsx
      } else {
        await updateRecordSection(record.id, section, data)
      }
```

...ส่วนอื่น บันทึกที่ Request ตรง ๆ

**บรรทัด 76**

```tsx
      toast('บันทึกข้อมูลแล้ว')
```

แสดงข้อความ "บันทึกข้อมูลแล้ว"

**บรรทัด 77**

```tsx
      reload()
```

สั่งโหลดข้อมูลใหม่

**บรรทัด 78–79**

```tsx
    } catch (e) {
      toast('บันทึกไม่สำเร็จ', 'err')
```

ถ้าพลาด แสดงข้อความสีแดง "บันทึกไม่สำเร็จ"

**บรรทัด 80**

```tsx
      throw e
```

ส่งข้อผิดพลาดต่อ ให้ส่วนที่กด Save รู้ว่ายังไม่สำเร็จ (จะไม่ปิดโหมดแก้ไข)

**บรรทัด 81–82**

```tsx
    }
  }
```

ปิด

**บรรทัด 84**

```tsx
  /** สร้างรายการวันนี้ (อุปกรณ์ที่ยังไม่มีรายการ) */
```

คอมเมนต์

**บรรทัด 85**

```tsx
  async function createToday() {
```

ฟังก์ชัน createToday — สร้าง Request วันนี้ให้อุปกรณ์ที่ยังไม่มีรายการ

**บรรทัด 86**

```tsx
    const id = await createRecord({ deviceId, date: todayStr() })
```

สร้างรายการใหม่ (อุปกรณ์นี้ + วันนี้)

**บรรทัด 87**

```tsx
    reload()
```

สั่งโหลดข้อมูลใหม่

**บรรทัด 88**

```tsx
    if (id) onSelectRecord(id)
```

ถ้าได้รหัสรายการใหม่ เปิดรายการนั้น

**บรรทัด 89**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 91**

```tsx
  const r = record ?? null
```

r = Request (ถ้าไม่มีเป็น null)

**บรรทัด 92**

```tsx
  const d = device ?? null
```

d = อุปกรณ์ (ถ้าไม่มีเป็น null)

**บรรทัด 93**

```tsx
  const loading = loadingDevice || loadingRecord
```

กำลังโหลดอยู่ไหม (อุปกรณ์หรือ Request ยังโหลดไม่เสร็จ)

**บรรทัด 95**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 96–100**

```tsx
    <SlidePanel
      open
      onClose={onClose}
      head={<DetailHeader record={r} device={d} onOpenCalendar={() => setCalendarOpen(true)} onSelectRecord={onSelectRecord} onChanged={reload} />}
    >
```

กรอบแผงด้านขวา (เปิดอยู่เสมอ) กดปิดแล้วเรียก onClose และใส่หัวแผง (วันที่ ปุ่มปฏิทิน Duplicate More)

**บรรทัด 101–105**

```tsx
      {d && (
        <div className="p-devname">
          {catLabel(d.cat)} · {devLabel(d)}
        </div>
      )}
```

ถ้ามีอุปกรณ์ แสดงบรรทัด "หมวด · ชื่ออุปกรณ์"

**บรรทัด 106–107**

```tsx
      {loading ? (
        <EmptyState message="กำลังโหลด..." />
```

ถ้ากำลังโหลด แสดง "กำลังโหลด..."

**บรรทัด 108–109**

```tsx
      ) : !d ? (
        <EmptyState message="ไม่พบข้อมูลอุปกรณ์" />
```

ถ้าไม่พบอุปกรณ์ แสดง "ไม่พบข้อมูลอุปกรณ์"

**บรรทัด 110–117**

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

**บรรทัด 118–119**

```tsx
      ) : (
        <>
```

ไม่งั้น (มีครบ) แสดงส่วนต่าง ๆ

**บรรทัด 120**

```tsx
          <RequestSection key={`req-${r.id}`} record={r} device={d} canEdit={canEdit} canApprove={canApprove} onSave={(v) => saveSection('request', v)} />
```

ส่วน Request — key ผูกกับรหัสรายการ ทำให้เปลี่ยนรายการแล้วส่วนนี้เริ่มใหม่ (ล้างโหมดแก้ไขเก่า) และส่งสิทธิ์ canApprove ให้ด้วย (ใช้จำกัดตัวเลือกสถานะ)

**บรรทัด 121–123**

```tsx
          {d.form !== 'std' && (
            <InspectionSection key={`ins-${r.id}`} form={form} value={r.inspection} canEdit={canEdit} onSave={(v) => saveSection('inspection', v)} />
          )}
```

ส่วน Inspection (แบบฟอร์มตรวจไฟฟ้า) แสดงเฉพาะอุปกรณ์ที่ไม่ใช่แบบมาตรฐาน

**บรรทัด 124–131**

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

**บรรทัด 132**

```tsx
          <PersonSection key={`cus-${r.id}`} title="Customer" value={r.customer} canEdit={canEdit} onSave={(v) => saveSection('customer', v)} />
```

ส่วน Customer (ผู้ลงนามฝั่งลูกค้า)

**บรรทัด 133**

```tsx
          <ReportSection record={r} canEdit={canEdit} onChanged={reload} />
```

ส่วน Report (รูปและเอกสาร)

**บรรทัด 134–135**

```tsx
        </>
      )}
```

ปิดกลุ่มและปิดเงื่อนไข

**บรรทัด 137–147**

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

**บรรทัด 148–150**

```tsx
    </SlidePanel>
  )
}
```

ปิดกรอบแผง ปิดการส่งคืน และปิดชิ้นส่วน
