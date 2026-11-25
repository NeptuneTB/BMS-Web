import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { confirmRecord, deleteRecord, markCompleted, rejectRecord, submitForConfirmation } from '../../api/inspections.api'
import { OPEN_STATUSES } from '../../constants/status'
import { usePermission } from '../../hooks/usePermission'
import { toast } from '../../hooks/useToast'
import type { Device } from '../../types/device'
import type { MaintenanceRecord } from '../../types/record'
import { fmtDate } from '../../utils/date'
import { downloadBlob } from '../../utils/file'
import { devLabel } from '../../utils/labels'
import ConfirmDialog from '../ui/ConfirmDialog'
import Icon from '../ui/Icon'
import MenuItem from '../ui/MenuItem'
import PopupMenu from '../ui/PopupMenu'
import ScheduleChangeDialog from './ScheduleChangeDialog'

type MoreMenuProps = {
  record: MaintenanceRecord
  device: Device
  /** หลังเปลี่ยนสถานะ (ให้แผงโหลดใหม่) */
  onChanged: () => void
  /** หลังลบรายการ */
  onDeleted: () => void
}

/** ปุ่ม More: Print / Export / ส่งงาน / ยืนยันงาน / ส่งกลับแก้ไข / Mark as Completed / เลื่อน-ข้ามรอบ / เปิด Work Order / Delete */
export default function MoreMenu({ record, device, onChanged, onDeleted }: MoreMenuProps) {
  const perm = usePermission()
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [change, setChange] = useState<'POSTPONE' | 'SKIP' | null>(null)
  const navigate = useNavigate()

  /** Print (พิมพ์เฉพาะแผงรายละเอียด) */
  function handlePrint() {
    document.body.classList.add('print-panel')
    window.print()
    setTimeout(() => document.body.classList.remove('print-panel'), 500)
  }

  /** Export (.json) */
  function handleExport() {
    downloadBlob(new Blob([JSON.stringify({ device, record }, null, 2)], { type: 'application/json' }), `${record.id}.json`)
  }

  /** เรียก API แล้วแจ้งผล (error เป็น toast สีแดง) */
  async function run(fn: () => Promise<void>, ok: string) {
    try {
      await fn()
      toast(ok)
      onChanged()
    } catch (e) {
      toast(e instanceof Error ? e.message : 'ทำรายการไม่สำเร็จ', 'err')
    }
  }

  const isAdmin = perm.canApprove()
  const s = record.status
  const closed = s === 'เสร็จสิ้น' || s === 'ยกเลิก' || s === 'ข้ามรอบ'
  // เลื่อน / ข้ามรอบ: เฉพาะงานที่ยังไม่เริ่มส่ง และไม่มีคำขอค้างอยู่
  const reviewer = perm.canReviewSchedule()
  const canChange = OPEN_STATUSES.includes(s) && !record.pendingChange && (reviewer || perm.canRequestSchedule())
  const pre = reviewer ? '' : 'ขอ'

  /** Delete (Admin) */
  async function handleDelete() {
    setConfirmDelete(false)
    await deleteRecord(record.id)
    toast('ลบรายการแล้ว')
    onDeleted()
  }

  return (
    <>
      <div className="split">
        <span className="split-l">More</span>
        <button
          className="split-r"
          type="button"
          aria-label="More actions"
          onClick={(e) => setAnchor(anchor ? null : e.currentTarget.parentElement)}
        >
          <Icon name="chevron" size={16} />
        </button>
      </div>
      <PopupMenu anchor={anchor} onClose={() => setAnchor(null)}>
        <MenuItem label="Print" onClick={handlePrint} />
        <MenuItem label="Export (.json)" onClick={handleExport} />
        {/* ช่าง: ส่งงานให้ Admin ยืนยัน */}
        {perm.canSubmit() && !isAdmin && !closed && s !== 'รอการยืนยัน' && (
          <MenuItem label="ส่งงาน (รอการยืนยัน)" onClick={() => run(() => submitForConfirmation(record.id), 'ส่งงานแล้ว — รอ Admin ยืนยัน')} />
        )}
        {/* Admin: ยืนยัน / ส่งกลับ งานที่ช่างส่งมา */}
        {isAdmin && s === 'รอการยืนยัน' && (
          <>
            <MenuItem label="ยืนยันงาน (เสร็จสิ้น)" onClick={() => run(() => confirmRecord(record.id), 'ยืนยันงานแล้ว — สถานะ เสร็จสิ้น')} />
            <MenuItem label="ส่งกลับให้ช่างแก้ไข" onClick={() => run(() => rejectRecord(record.id), 'ส่งกลับแล้ว — สถานะ กำลังดำเนินการ')} />
          </>
        )}
        {/* Admin: ปิดงานเองได้ทันที */}
        {isAdmin && !closed && s !== 'รอการยืนยัน' && (
          <MenuItem label="Mark as Completed" onClick={() => run(() => markCompleted(record.id), 'เปลี่ยนสถานะเป็น เสร็จสิ้น')} />
        )}
        {canChange && (
          <>
            <MenuItem label={`${pre}เลื่อนรอบ`} onClick={() => setChange('POSTPONE')} />
            <MenuItem label={`${pre}ข้ามรอบ`} onClick={() => setChange('SKIP')} />
          </>
        )}
        {perm.canCreateWorkOrder() && (
          <MenuItem
            label="เปิด Work Order (แจ้งซ่อม)"
            onClick={() => navigate(`/work-orders?new=1&equipmentId=${encodeURIComponent(device.id)}&requestId=${record.id}`)}
          />
        )}
        {perm.canDelete() && <MenuItem label="Delete this record" danger onClick={() => setConfirmDelete(true)} />}
      </PopupMenu>
      {change && (
        <ScheduleChangeDialog
          record={record}
          type={change}
          direct={reviewer}
          onClose={() => setChange(null)}
          onDone={() => {
            setChange(null)
            onChanged()
          }}
        />
      )}
      <ConfirmDialog
        open={confirmDelete}
        message={`ลบรายการวันที่ ${fmtDate(record.date)} ของ ${devLabel(device)} ?`}
        okLabel="Delete"
        danger
        onConfirm={handleDelete}
        onCancel={() => setConfirmDelete(false)}
      />
    </>
  )
}
