# `frontend/src/pages/my-request/index.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/pages/my-request/index.tsx`](../../../../../../../frontend/src/pages/my-request/index.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

หน้า My Request: ตารางงานที่ผู้ใช้คนนี้แจ้งเอง, ปุ่ม Add เปิดฟอร์มแจ้งงานใหม่, กดแถวเปิดแผงรายละเอียด

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (19 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 20**

```tsx
import { useState } from 'react'
```

ดึง useState

**บรรทัด 21**

```tsx
import { useQuery, useQueryClient } from '@tanstack/react-query'
```

ดึงตัวโหลดข้อมูลและตัวสั่งโหลดใหม่

**บรรทัด 22**

```tsx
import { listMyRequests } from '../../api/inspections.api'
```

ดึงฟังก์ชันขอรายการ My Request

**บรรทัด 23**

```tsx
import { queryKeys } from '../../api/query-keys'
```

ดึงชื่อเรียกกลางของข้อมูล

**บรรทัด 24**

```tsx
import DetailPanel from '../../components/detail/DetailPanel'
```

ดึงแผงรายละเอียด

**บรรทัด 25**

```tsx
import Button from '../../components/ui/Button'
```

ดึงปุ่ม

**บรรทัด 26**

```tsx
import ListTable from '../../components/ui/ListTable'
```

ดึงตารางมาตรฐาน

**บรรทัด 27**

```tsx
import { devLabel } from '../../utils/labels'
```

ดึงตัวช่วยชื่ออุปกรณ์

**บรรทัด 28**

```tsx
import AddRequestForm from './AddRequestForm'
```

ดึงฟอร์มแจ้งงานใหม่

**บรรทัด 30**

```tsx
/** แผงที่เปิดอยู่: ฟอร์มเพิ่ม / รายละเอียดรายการ */
```

คอมเมนต์

**บรรทัด 31**

```tsx
type PanelState = { kind: 'add' } | { kind: 'detail'; deviceId: string; recordId: string | null } | null
```

แผงที่เปิดอยู่: ฟอร์มเพิ่ม / รายละเอียด (อุปกรณ์ + งาน) / ไม่เปิด (null)

**บรรทัด 33**

```tsx
/** หน้า My Request: รายการที่ตัวเองแจ้ง + เพิ่ม Request */
```

คอมเมนต์

**บรรทัด 34**

```tsx
export default function MyRequest() {
```

ประกาศหน้า MyRequest

**บรรทัด 35**

```tsx
  const qc = useQueryClient()
```

หยิบตัวสั่งโหลดใหม่

**บรรทัด 36**

```tsx
  const [panel, setPanel] = useState<PanelState>(null)
```

แผงที่เปิดอยู่ (เริ่มต้นไม่เปิด)

**บรรทัด 38**

```tsx
  /** โหลดรายการ */
```

คอมเมนต์

**บรรทัด 39–42**

```tsx
  const { data: recs = [], isLoading } = useQuery({
    queryKey: queryKeys.myRequests,
    queryFn: listMyRequests,
  })
```

โหลดรายการงานของฉัน

**บรรทัด 44–47**

```tsx
  /** เปิดฟอร์มเพิ่ม Request */
  function openAddRequest() {
    setPanel({ kind: 'add' })
  }
```

ฟังก์ชัน openAddRequest — เปิดฟอร์มเพิ่ม

**บรรทัด 49**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 50**

```tsx
    <div className="card">
```

การ์ดหน้า

**บรรทัด 51–56**

```tsx
      <div className="title-row">
        <h1 className="page-title">My Request</h1>
        <Button icon="plus" className="add-btn" onClick={openAddRequest}>
          Add
        </Button>
      </div>
```

แถวหัว: หัวข้อ "My Request" และปุ่ม Add

**บรรทัด 57–66**

```tsx
      <ListTable
        loading={isLoading}
        cols={[{ label: 'ID', cls: 'c-id' }, { label: 'Device' }]}
        rows={recs.map((r, i) => ({ key: r.id, cells: [String(i + 1), devLabel(r.device)] }))}
        selectedKey={panel?.kind === 'detail' ? panel.recordId : null}
        onRowClick={(id) => {
          const r = recs.find((x) => x.id === id)
          if (r) setPanel({ kind: 'detail', deviceId: r.device.id, recordId: r.id })
        }}
      />
```

ตาราง: คอลัมน์ ID และ Device, ไฮไลต์งานที่เปิดอยู่, กดแถวแล้วหางานนั้นและเปิดแผงรายละเอียดของอุปกรณ์+งาน

**บรรทัด 68–76**

```tsx
      {panel?.kind === 'add' && (
        <AddRequestForm
          onClose={() => setPanel(null)}
          onDone={() => {
            qc.invalidateQueries({ queryKey: queryKeys.myRequests })
            setPanel(null)
          }}
        />
      )}
```

ถ้าเปิดฟอร์มเพิ่ม: ปิด → ปิดแผง / ส่งสำเร็จ → สั่งโหลดรายการใหม่แล้วปิดแผง

**บรรทัด 77–85**

```tsx
      {panel?.kind === 'detail' && (
        <DetailPanel
          key={panel.deviceId}
          deviceId={panel.deviceId}
          recordId={panel.recordId ?? undefined}
          onSelectRecord={(recordId) => setPanel({ ...panel, recordId })}
          onClose={() => setPanel(null)}
        />
      )}
```

ถ้าเปิดรายละเอียด: แสดงแผงรายละเอียด แผงขอเปลี่ยนงาน → เปลี่ยนงานที่เปิด / ปิด → ปิดแผง

**บรรทัด 86–88**

```tsx
    </div>
  )
}
```

ปิดการ์ด ปิดการส่งคืน และปิดหน้า
