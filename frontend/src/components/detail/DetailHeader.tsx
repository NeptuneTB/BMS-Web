import { useState } from 'react'
import { usePermission } from '../../hooks/usePermission'
import type { Device } from '../../types/device'
import type { MaintenanceRecord } from '../../types/record'
import { fmtDate } from '../../utils/date'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import DuplicateDialog from './DuplicateDialog'
import MoreMenu from './MoreMenu'

type DetailHeaderProps = {
  record: MaintenanceRecord | null
  device: Device | null
  onOpenCalendar: () => void
  /** เปิดรายการอื่น (หลัง Duplicate) */
  onSelectRecord: (recordId: string | null) => void
  onChanged: () => void
}

/** หัวแผง: วันที่ + ไอคอนปฏิทิน + ปุ่ม Duplicate / More */
export default function DetailHeader({ record, device, onOpenCalendar, onSelectRecord, onChanged }: DetailHeaderProps) {
  const perm = usePermission()
  const [dupOpen, setDupOpen] = useState(false)

  return (
    <>
      <div className="p-date">
        <span>{record ? fmtDate(record.date) : 'DD-MM-YYYY'}</span>
        <button className="icon-btn" type="button" title="เปิดปฏิทินของอุปกรณ์นี้" aria-label="Open calendar" onClick={onOpenCalendar}>
          <Icon name="calendar" size={28} />
        </button>
      </div>
      <div className="p-spacer" />
      {record && perm.canEdit() && (
        <Button icon="copy" onClick={() => setDupOpen(true)}>
          Duplicate
        </Button>
      )}
      {record && device && <MoreMenu record={record} device={device} onChanged={onChanged} onDeleted={() => onSelectRecord(null)} />}
      {record && (
        <DuplicateDialog
          open={dupOpen}
          recordId={record.id}
          onClose={() => setDupOpen(false)}
          onDone={(id) => {
            setDupOpen(false)
            onSelectRecord(id)
          }}
        />
      )}
    </>
  )
}
