import { useQuery } from '@tanstack/react-query'
import { useSearchParams } from 'react-router-dom'
import { listEquipment } from '../../api/equipment.api'
import { queryKeys } from '../../api/query-keys'
import DetailPanel from '../../components/detail/DetailPanel'
import ListTable from '../../components/ui/ListTable'
import type { DeviceCategory } from '../../types/device'

type CategoryPageProps = {
  cat: DeviceCategory
}

/** หน้าหมวดอุปกรณ์: ตาราง All Requests (ID | Device) + แผงรายละเอียดด้านขวา
 *  อุปกรณ์/รายการที่เปิดอยู่เก็บใน URL (?device=&record=) เพื่อให้ลิงก์จากแจ้งเตือน/ปฏิทินเปิดได้ตรง */
export default function CategoryPage({ cat }: CategoryPageProps) {
  const [params, setParams] = useSearchParams()
  const deviceId = params.get('device')
  const recordId = params.get('record') ?? undefined

  /** โหลดรายการของหมวด */
  const { data: devices = [], isLoading } = useQuery({
    queryKey: [...queryKeys.equipment, 'list', cat],
    queryFn: () => listEquipment(cat),
  })

  /** เลือกแถว -> เปิด DetailPanel */
  function selectRecord(devId: string, recId?: string | null) {
    setParams(recId ? { device: devId, record: recId } : { device: devId })
  }

  /** ปิดแผง */
  function closeDetail() {
    setParams({})
  }

  return (
    <div className="card">
      <h1 className="page-title">All Requests</h1>
      <ListTable
        loading={isLoading}
        cols={[{ label: 'ID', cls: 'c-id' }, { label: 'Device' }]}
        rows={devices.map((d, i) => ({ key: d.id, cells: [String(i + 1), d.name] }))}
        selectedKey={deviceId}
        onRowClick={(id) => selectRecord(id)}
      />
      {deviceId && (
        <DetailPanel
          key={deviceId}
          deviceId={deviceId}
          recordId={recordId}
          onSelectRecord={(id) => selectRecord(deviceId, id)}
          onClose={closeDetail}
        />
      )}
    </div>
  )
}
