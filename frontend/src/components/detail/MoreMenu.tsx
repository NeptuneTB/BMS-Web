/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   เมนู More ในแผงรายละเอียด: พิมพ์ Export ทำเครื่องหมายว่าเสร็จ และลบงาน (ตามสิทธิ์)
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - api/inspections.api.ts
 *   - components/ui/ConfirmDialog.tsx
 *   - components/ui/Icon.tsx
 *   - components/ui/MenuItem.tsx
 *   - components/ui/PopupMenu.tsx
 *   - hooks/usePermission.ts
 *   - hooks/useToast.ts
 *   - types/device.ts
 *   - types/record.ts
 *   - utils/date.ts
 *   - utils/file.ts
 *   - utils/labels.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/detail/DetailHeader.tsx
 * ── จบคู่มือไฟล์ ──
 */
import { useState } from 'react'
import { deleteRecord, markCompleted } from '../../api/inspections.api'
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

type MoreMenuProps = {
  record: MaintenanceRecord
  device: Device
  /** หลังเปลี่ยนสถานะ (ให้แผงโหลดใหม่) */
  onChanged: () => void
  /** หลังลบรายการ */
  onDeleted: () => void
}

/** ปุ่ม More: Print / Export / Mark as Completed / Delete */
export default function MoreMenu({ record, device, onChanged, onDeleted }: MoreMenuProps) {
  const perm = usePermission()
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const [confirmDelete, setConfirmDelete] = useState(false)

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

  /** Mark as Completed */
  async function handleMarkCompleted() {
    await markCompleted(record.id)
    toast('เปลี่ยนสถานะเป็น เสร็จสิ้น')
    onChanged()
  }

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
        {perm.canEdit() && record.status !== 'เสร็จสิ้น' && <MenuItem label="Mark as Completed" onClick={handleMarkCompleted} />}
        {perm.canDelete() && <MenuItem label="Delete this record" danger onClick={() => setConfirmDelete(true)} />}
      </PopupMenu>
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
