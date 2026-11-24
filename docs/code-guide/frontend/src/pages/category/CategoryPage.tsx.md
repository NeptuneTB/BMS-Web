# `frontend/src/pages/category/CategoryPage.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/category/`](README.md) · ไฟล์จริง: [`frontend/src/pages/category/CategoryPage.tsx`](../../../../../../frontend/src/pages/category/CategoryPage.tsx)

## ไฟล์นี้ทำอะไร

หน้ารายการอุปกรณ์ของแต่ละหมวด (ใช้ร่วมกันทั้ง UPS / Battery / Chiller / Electrical)
ตาราง "All Requests" (ลำดับ | ชื่ออุปกรณ์) กดแล้วเปิดแผงรายละเอียดด้านขวา
อุปกรณ์และงานที่เปิดอยู่เก็บไว้ใน URL (?device=...&record=...) ลิงก์จากกระดิ่งหรือปฏิทินจึงเปิดตรงงานได้ และกดย้อนกลับในเบราว์เซอร์ได้

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/api/equipment.api.ts`](../../api/equipment.api.ts.md)
- [`frontend/src/api/query-keys.ts`](../../api/query-keys.ts.md)
- [`frontend/src/components/detail/DetailPanel.tsx`](../../components/detail/DetailPanel.tsx.md)
- [`frontend/src/components/ui/ListTable.tsx`](../../components/ui/ListTable.tsx.md)
- [`frontend/src/types/device.ts`](../../types/device.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/pages/battery/index.tsx`](../battery/index.tsx.md)
- [`frontend/src/pages/chiller/index.tsx`](../chiller/index.tsx.md)
- [`frontend/src/pages/electrical-system/index.tsx`](../electrical-system/index.tsx.md)
- [`frontend/src/pages/ups/index.tsx`](../ups/index.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import { useQuery } from '@tanstack/react-query'
```

ดึงตัวโหลดข้อมูล

**บรรทัด 2**

```tsx
import { useSearchParams } from 'react-router-dom'
```

ดึง useSearchParams — อ่าน/เขียนส่วน ?... ของ URL

**บรรทัด 3**

```tsx
import { listEquipment } from '../../api/equipment.api'
```

ดึงฟังก์ชันขอรายการอุปกรณ์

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
import ListTable from '../../components/ui/ListTable'
```

ดึงตารางมาตรฐาน

**บรรทัด 7**

```tsx
import type { DeviceCategory } from '../../types/device'
```

ดึงนิยามหมวดอุปกรณ์

**บรรทัด 9–11**

```tsx
type CategoryPageProps = {
  cat: DeviceCategory
}
```

รับค่า cat — หมวดของหน้านี้

**บรรทัด 13–14**

```tsx
/** หน้าหมวดอุปกรณ์: ตาราง All Requests (ID | Device) + แผงรายละเอียดด้านขวา
 *  อุปกรณ์/รายการที่เปิดอยู่เก็บใน URL (?device=&record=) เพื่อให้ลิงก์จากแจ้งเตือน/ปฏิทินเปิดได้ตรง */
```

คอมเมนต์อธิบายหน้า

**บรรทัด 15**

```tsx
export default function CategoryPage({ cat }: CategoryPageProps) {
```

ประกาศหน้า CategoryPage

**บรรทัด 16**

```tsx
  const [params, setParams] = useSearchParams()
```

อ่านค่าใน URL และฟังก์ชันเปลี่ยนค่า

**บรรทัด 17**

```tsx
  const deviceId = params.get('device')
```

อุปกรณ์ที่เปิดอยู่ (จาก ?device=)

**บรรทัด 18**

```tsx
  const recordId = params.get('record') ?? undefined
```

งานที่เปิดอยู่ (จาก ?record= — ไม่มีก็ได้)

**บรรทัด 20**

```tsx
  /** โหลดรายการของหมวด */
```

คอมเมนต์

**บรรทัด 21–24**

```tsx
  const { data: devices = [], isLoading } = useQuery({
    queryKey: [...queryKeys.equipment, 'list', cat],
    queryFn: () => listEquipment(cat),
  })
```

โหลดรายการอุปกรณ์ของหมวดนี้

**บรรทัด 26**

```tsx
  /** เลือกแถว -> เปิด DetailPanel */
```

คอมเมนต์

**บรรทัด 27–29**

```tsx
  function selectRecord(devId: string, recId?: string | null) {
    setParams(recId ? { device: devId, record: recId } : { device: devId })
  }
```

ฟังก์ชัน selectRecord: เขียนรหัสอุปกรณ์ (และงาน ถ้ามี) ลง URL → แผงรายละเอียดเปิดเอง

**บรรทัด 31–34**

```tsx
  /** ปิดแผง */
  function closeDetail() {
    setParams({})
  }
```

ฟังก์ชัน closeDetail: ล้างค่าใน URL → แผงปิด

**บรรทัด 36**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 37**

```tsx
    <div className="card">
```

การ์ดหน้า

**บรรทัด 38**

```tsx
      <h1 className="page-title">All Requests</h1>
```

หัวข้อ "All Requests"

**บรรทัด 39–45**

```tsx
      <ListTable
        loading={isLoading}
        cols={[{ label: 'ID', cls: 'c-id' }, { label: 'Device' }]}
        rows={devices.map((d, i) => ({ key: d.id, cells: [String(i + 1), d.name] }))}
        selectedKey={deviceId}
        onRowClick={(id) => selectRecord(id)}
      />
```

ตาราง: คอลัมน์ ID และ Device, แถวละอุปกรณ์ (ลำดับ + ชื่อ), ไฮไลต์อุปกรณ์ที่เปิดอยู่, กดแถวแล้วเปิดอุปกรณ์นั้น

**บรรทัด 46–54**

```tsx
      {deviceId && (
        <DetailPanel
          key={deviceId}
          deviceId={deviceId}
          recordId={recordId}
          onSelectRecord={(id) => selectRecord(deviceId, id)}
          onClose={closeDetail}
        />
      )}
```

ถ้ามีอุปกรณ์ที่เปิดอยู่ แสดงแผงรายละเอียด
key ผูกกับรหัสอุปกรณ์ — เปลี่ยนอุปกรณ์แล้วแผงเริ่มใหม่ทั้งหมด / แผงขอเปลี่ยนงาน → เขียน URL ใหม่ / ปิดแผง → ล้าง URL

**บรรทัด 55–57**

```tsx
    </div>
  )
}
```

ปิดการ์ด ปิดการส่งคืน และปิดหน้า
