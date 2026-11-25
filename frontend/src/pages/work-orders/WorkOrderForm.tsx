import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { getEquipment, listEquipment } from '../../api/equipment.api'
import { queryKeys } from '../../api/query-keys'
import { createWorkOrder, listAssignees } from '../../api/work-orders.api'
import SlidePanel from '../../components/detail/SlidePanel'
import Button from '../../components/ui/Button'
import { CATEGORIES } from '../../constants/categories'
import { WO_PRIORITIES } from '../../constants/status'
import { usePermission } from '../../hooks/usePermission'
import { toast } from '../../hooks/useToast'
import type { DeviceCategory } from '../../types/device'
import type { WorkOrderPriority } from '../../types/work-order'
import { devLabel } from '../../utils/labels'

type WorkOrderFormProps = {
  /** เปิดจากแผงรายละเอียด Request: อุปกรณ์ / Request ที่พบปัญหา */
  equipmentId?: string
  requestId?: string
  onDone: (id: string) => void
  onClose: () => void
}

/** เปิด Work Order (แจ้งซ่อม): อุปกรณ์ / หัวข้อ / รายละเอียด / ความเร่งด่วน / กำหนดเสร็จ / มอบหมาย (Admin) */
export default function WorkOrderForm({ equipmentId, requestId, onDone, onClose }: WorkOrderFormProps) {
  const qc = useQueryClient()
  const perm = usePermission()
  const manager = perm.canManageWorkOrders()
  const [f, setF] = useState({
    cat: '' as DeviceCategory | '',
    deviceId: equipmentId ?? '',
    title: '',
    description: '',
    priority: 'กลาง' as WorkOrderPriority,
    dueDate: '',
    assignedToId: '',
  })
  const [busy, setBusy] = useState(false)
  const set = (p: Partial<typeof f>) => setF((x) => ({ ...x, ...p }))

  // อุปกรณ์ที่ส่งมาจาก Request (ล็อกไว้)
  const { data: fixed } = useQuery({
    queryKey: [...queryKeys.equipment, equipmentId],
    queryFn: () => getEquipment(equipmentId!),
    enabled: !!equipmentId,
  })
  const { data: devices = [] } = useQuery({
    queryKey: [...queryKeys.equipment, 'list', f.cat],
    queryFn: () => listEquipment(f.cat as DeviceCategory),
    enabled: !equipmentId && !!f.cat,
  })
  const { data: assignees = [] } = useQuery({
    queryKey: [...queryKeys.workOrders, 'assignees'],
    queryFn: listAssignees,
    enabled: manager,
  })

  async function submit(e?: React.FormEvent) {
    e?.preventDefault()
    if (!f.deviceId || !f.title.trim()) return toast('กรุณาเลือกอุปกรณ์และกรอกหัวข้อ', 'err')
    setBusy(true)
    try {
      const r = await createWorkOrder({
        equipmentId: f.deviceId,
        requestId,
        title: f.title.trim(),
        description: f.description.trim(),
        priority: f.priority,
        dueDate: f.dueDate || undefined,
        assignedToId: f.assignedToId || undefined,
      })
      toast(`เปิด ${r.code} แล้ว`)
      qc.invalidateQueries({ queryKey: queryKeys.workOrders })
      qc.invalidateQueries({ queryKey: queryKeys.records })
      onDone(r.id)
    } catch (err) {
      toast(err instanceof Error ? err.message : 'เปิดงานไม่สำเร็จ', 'err')
    } finally {
      setBusy(false)
    }
  }

  const req = (t: string) => (
    <span>
      {t} <b className="req">*</b>
    </span>
  )

  return (
    <SlidePanel open onClose={onClose} head={<b className="p-date">เปิด Work Order</b>}>
      <form className="form-grid" onSubmit={submit}>
        <label className="f-label">{req('อุปกรณ์')}</label>
        <div className="f-ctl">
          {equipmentId ? (
            <div>
              {fixed ? devLabel(fixed) : equipmentId}
              {requestId && <div className="muted">เปิดจาก Request ของอุปกรณ์นี้</div>}
            </div>
          ) : (
            <div className="auto-row">
              <select className="in gray" value={f.cat} onChange={(e) => set({ cat: e.target.value as DeviceCategory, deviceId: '' })} aria-label="หมวด">
                <option value="">หมวด</option>
                {CATEGORIES.map((c) => (
                  <option key={c.key} value={c.key}>
                    {c.label}
                  </option>
                ))}
              </select>
              <select className="in gray" value={f.deviceId} onChange={(e) => set({ deviceId: e.target.value })} aria-label="อุปกรณ์">
                <option value="">อุปกรณ์</option>
                {devices.map((d) => (
                  <option key={d.id} value={d.id}>
                    {devLabel(d)}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        <label className="f-label">{req('หัวข้อ')}</label>
        <div className="f-ctl">
          <input className="in gray" maxLength={200} value={f.title} onChange={(e) => set({ title: e.target.value })} placeholder="เช่น แบตเตอรี่เสื่อม / มีเสียงดังผิดปกติ" />
        </div>

        <label className="f-label">รายละเอียด</label>
        <div className="f-ctl">
          <textarea className="in gray" rows={4} maxLength={5000} value={f.description} onChange={(e) => set({ description: e.target.value })} />
        </div>

        <label className="f-label">ความเร่งด่วน</label>
        <div className="f-ctl">
          <select className="in gray" value={f.priority} onChange={(e) => set({ priority: e.target.value as WorkOrderPriority })}>
            {WO_PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <label className="f-label">กำหนดเสร็จ</label>
        <div className="f-ctl">
          <input type="date" className="in gray" value={f.dueDate} onChange={(e) => set({ dueDate: e.target.value })} />
        </div>

        {manager && (
          <>
            <label className="f-label">มอบหมายให้</label>
            <div className="f-ctl">
              <select className="in gray" value={f.assignedToId} onChange={(e) => set({ assignedToId: e.target.value })}>
                <option value="">ยังไม่มอบหมาย</option>
                {assignees.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({u.username})
                  </option>
                ))}
              </select>
            </div>
          </>
        )}

        <div className="f-actions">
          <Button onClick={onClose}>Cancel</Button>
          <Button icon="check" type="submit" variant="primary" disabled={busy}>
            เปิดงาน
          </Button>
        </div>
      </form>
    </SlidePanel>
  )
}
