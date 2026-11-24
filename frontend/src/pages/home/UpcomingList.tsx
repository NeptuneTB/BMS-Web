import ListTable from '../../components/ui/ListTable'
import StatusBadge from '../../components/ui/StatusBadge'
import type { NotificationItem } from '../../types/notification'
import { fmtDate } from '../../utils/date'
import { catLabel, devLabel } from '../../utils/labels'

type UpcomingListProps = {
  items: NotificationItem[]
  loading?: boolean
  onOpen: (item: NotificationItem) => void
}

/** รายการงานที่กำลังจะมาถึง (Date | Device | Category | Status) */
export default function UpcomingList({ items, loading, onOpen }: UpcomingListProps) {
  return (
    <ListTable
      loading={loading}
      cols={[{ label: 'Date', cls: 'c-narrow' }, { label: 'Device' }, { label: 'Category', cls: 'c-narrow' }, { label: 'Status', cls: 'c-narrow' }]}
      rows={items.map((n) => ({
        key: n.recordId,
        cells: [fmtDate(n.date), devLabel(n.device), catLabel(n.device.cat), <StatusBadge status={n.status} />],
      }))}
      onRowClick={(key) => {
        const item = items.find((n) => n.recordId === key)
        if (item) onOpen(item)
      }}
    />
  )
}
