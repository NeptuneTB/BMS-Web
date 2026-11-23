/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตารางงานที่กำลังจะถึงในหน้า Home (วันที่ อุปกรณ์ หมวด สถานะ) กดแถวเพื่อเปิดรายละเอียด
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - components/ui/ListTable.tsx
 *   - components/ui/StatusBadge.tsx
 *   - types/notification.ts
 *   - utils/date.ts
 *   - utils/labels.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - pages/home/index.tsx
 * ── จบคู่มือไฟล์ ──
 */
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
