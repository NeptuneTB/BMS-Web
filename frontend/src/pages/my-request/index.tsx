import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { listMyRequests } from '../../api/my-requests.api'
import { queryKeys } from '../../api/query-keys'
import DetailPanel from '../../components/detail/DetailPanel'
import Button from '../../components/ui/Button'
import ListTable from '../../components/ui/ListTable'
import { devLabel } from '../../utils/labels'
import AddRequestForm from './AddRequestForm'

/** แผงที่เปิดอยู่: ฟอร์มเพิ่ม / รายละเอียดรายการ */
type PanelState = { kind: 'add' } | { kind: 'detail'; deviceId: string; recordId: string | null } | null

/** หน้า My Request: รายการที่ตัวเองแจ้ง + เพิ่ม Request */
export default function MyRequest() {
  const qc = useQueryClient()
  const [panel, setPanel] = useState<PanelState>(null)

  /** โหลดรายการ */
  const { data: recs = [], isLoading } = useQuery({
    queryKey: queryKeys.myRequests,
    queryFn: listMyRequests,
  })

  /** เปิดฟอร์มเพิ่ม Request */
  function openAddRequest() {
    setPanel({ kind: 'add' })
  }

  return (
    <div className="card">
      <div className="title-row">
        <h1 className="page-title">My Request</h1>
        <Button icon="plus" className="add-btn" onClick={openAddRequest}>
          Add
        </Button>
      </div>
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

      {panel?.kind === 'add' && (
        <AddRequestForm
          onClose={() => setPanel(null)}
          onDone={() => {
            qc.invalidateQueries({ queryKey: queryKeys.myRequests })
            setPanel(null)
          }}
        />
      )}
      {panel?.kind === 'detail' && (
        <DetailPanel
          key={panel.deviceId}
          deviceId={panel.deviceId}
          recordId={panel.recordId ?? undefined}
          onSelectRecord={(recordId) => setPanel({ ...panel, recordId })}
          onClose={() => setPanel(null)}
        />
      )}
    </div>
  )
}
