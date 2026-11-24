import { STATUS_CLASS } from '../../constants/status'
import type { RecordStatus } from '../../types/record'

type StatusBadgeProps = {
  status?: RecordStatus
}

/** ป้ายสถานะงาน */
export default function StatusBadge({ status }: StatusBadgeProps) {
  return <span className={`badge ${status ? STATUS_CLASS[status] : ''}`}>{status || '—'}</span>
}
