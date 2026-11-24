# `frontend/src/pages/my-request/index.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/my-request/`](README.md) · ไฟล์จริง: [`frontend/src/pages/my-request/index.tsx`](../../../../../../frontend/src/pages/my-request/index.tsx)

## ไฟล์นี้ทำอะไร

หน้า My Request: ตารางงานที่ผู้ใช้คนนี้แจ้งเอง, ปุ่ม Add เปิดฟอร์มแจ้งงานใหม่, กดแถวเปิดแผงรายละเอียด

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/api/inspections.api.ts`](../../api/inspections.api.ts.md)
- [`frontend/src/api/query-keys.ts`](../../api/query-keys.ts.md)
- [`frontend/src/components/detail/DetailPanel.tsx`](../../components/detail/DetailPanel.tsx.md)
- [`frontend/src/components/ui/Button.tsx`](../../components/ui/Button.tsx.md)
- [`frontend/src/components/ui/ListTable.tsx`](../../components/ui/ListTable.tsx.md)
- [`frontend/src/pages/my-request/AddRequestForm.tsx`](AddRequestForm.tsx.md)
- [`frontend/src/utils/labels.ts`](../../utils/labels.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/app/router/routes.tsx`](../../app/router/routes.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import { useState } from 'react'
```

ดึง useState

**บรรทัด 2**

```tsx
import { useQuery, useQueryClient } from '@tanstack/react-query'
```

ดึงตัวโหลดข้อมูลและตัวสั่งโหลดใหม่

**บรรทัด 3**

```tsx
import { listMyRequests } from '../../api/inspections.api'
```

ดึงฟังก์ชันขอรายการ My Request

**บรรทัด 4**

```tsx
import { queryKeys } from '../../api/query-keys'
```

ดึงชื่อเรียกกลางของข้อมูล

**บรรทัด 5**

```tsx
import DetailPanel from '../../components/detail/DetailPanel'
```

ดึงแผงรายละเอียด

**บรรทัด 6**

```tsx
import Button from '../../components/ui/Button'
```

ดึงปุ่ม

**บรรทัด 7**

```tsx
import ListTable from '../../components/ui/ListTable'
```

ดึงตารางมาตรฐาน

**บรรทัด 8**

```tsx
import { devLabel } from '../../utils/labels'
```

ดึงตัวช่วยชื่ออุปกรณ์

**บรรทัด 9**

```tsx
import AddRequestForm from './AddRequestForm'
```

ดึงฟอร์มแจ้งงานใหม่

**บรรทัด 11**

```tsx
/** แผงที่เปิดอยู่: ฟอร์มเพิ่ม / รายละเอียดรายการ */
```

คอมเมนต์

**บรรทัด 12**

```tsx
type PanelState = { kind: 'add' } | { kind: 'detail'; deviceId: string; recordId: string | null } | null
```

แผงที่เปิดอยู่: ฟอร์มเพิ่ม / รายละเอียด (อุปกรณ์ + งาน) / ไม่เปิด (null)

**บรรทัด 14**

```tsx
/** หน้า My Request: รายการที่ตัวเองแจ้ง + เพิ่ม Request */
```

คอมเมนต์

**บรรทัด 15**

```tsx
export default function MyRequest() {
```

ประกาศหน้า MyRequest

**บรรทัด 16**

```tsx
  const qc = useQueryClient()
```

หยิบตัวสั่งโหลดใหม่

**บรรทัด 17**

```tsx
  const [panel, setPanel] = useState<PanelState>(null)
```

แผงที่เปิดอยู่ (เริ่มต้นไม่เปิด)

**บรรทัด 19**

```tsx
  /** โหลดรายการ */
```

คอมเมนต์

**บรรทัด 20–23**

```tsx
  const { data: recs = [], isLoading } = useQuery({
    queryKey: queryKeys.myRequests,
    queryFn: listMyRequests,
  })
```

โหลดรายการงานของฉัน

**บรรทัด 25–28**

```tsx
  /** เปิดฟอร์มเพิ่ม Request */
  function openAddRequest() {
    setPanel({ kind: 'add' })
  }
```

ฟังก์ชัน openAddRequest — เปิดฟอร์มเพิ่ม

**บรรทัด 30**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 31**

```tsx
    <div className="card">
```

การ์ดหน้า

**บรรทัด 32–37**

```tsx
      <div className="title-row">
        <h1 className="page-title">My Request</h1>
        <Button icon="plus" className="add-btn" onClick={openAddRequest}>
          Add
        </Button>
      </div>
```

แถวหัว: หัวข้อ "My Request" และปุ่ม Add

**บรรทัด 38–47**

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

**บรรทัด 49–57**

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

**บรรทัด 58–66**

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

**บรรทัด 67–69**

```tsx
    </div>
  )
}
```

ปิดการ์ด ปิดการส่งคืน และปิดหน้า
