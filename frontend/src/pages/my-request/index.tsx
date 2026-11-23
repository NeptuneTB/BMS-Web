/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   หน้า My Request: รายการงานที่ผู้ใช้คนนี้แจ้งไว้ ปุ่มเพิ่ม Request และเปิดดูรายละเอียด
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - api/inspections.api.ts
 *   - api/query-keys.ts
 *   - components/detail/DetailPanel.tsx
 *   - components/ui/Button.tsx
 *   - components/ui/ListTable.tsx
 *   - pages/my-request/AddRequestForm.tsx
 *   - utils/labels.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - app/router/routes.tsx
 * ── จบคู่มือไฟล์ ──
 */
import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { listMyRequests } from '../../api/inspections.api'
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
