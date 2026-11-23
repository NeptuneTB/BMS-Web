/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   กล่องที่เด้งขึ้นเมื่อกดวันในปฏิทิน แสดงรายการงานของวันนั้น
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - components/ui/Button.tsx
 *   - components/ui/Modal.tsx
 *   - components/ui/StatusBadge.tsx
 *   - types/record.ts
 *   - utils/date.ts
 *   - utils/labels.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/calendar/CalendarModal.tsx
 * ── จบคู่มือไฟล์ ──
 */
import type { RecordSummary } from '../../types/record'
import { fmtDate } from '../../utils/date'
import { catLabel, devLabel } from '../../utils/labels'
import Button from '../ui/Button'
import Modal from '../ui/Modal'
import StatusBadge from '../ui/StatusBadge'

type DayPopupProps = {
  /** YYYY-MM-DD (null = ปิด) */
  date: string | null
  items: RecordSummary[]
  onOpenRecord: (item: RecordSummary) => void
  onClose: () => void
}

/** ป๊อปอัพรายการในวัน: Request / อุปกรณ์ / Model, S/N -> "เปิดรายละเอียด" */
export default function DayPopup({ date, items, onOpenRecord, onClose }: DayPopupProps) {
  return (
    <Modal open={!!date} wide title={`ตรวจสอบวันที่ ${fmtDate(date ?? '')}`} onClose={onClose} className="day-modal">
      <div className="day-list">
        {items.map((r) => (
          <div key={r.id} className="day-item">
            <div className="day-item-top">
              <div>
                <div className="day-dev">{devLabel(r.device)}</div>
                <div className="day-cat">{catLabel(r.device.cat)}</div>
              </div>
              <StatusBadge status={r.status} />
            </div>
            {/* แถว Detail (Model / S/N) แสดงเฉพาะอุปกรณ์ที่มี Detail ตามแบบ */}
            {r.device.hasDetail && (
              <div className="day-detail">
                <span>Detail</span>
                <b>Model : {r.device.model || '----'}</b>
                <b>S/N : {r.device.sn || '----'}</b>
              </div>
            )}
            <div className="day-line">
              <span>Request</span>
              {r.service || '—'}
            </div>
            <div className="day-line">
              <span>Location</span>
              {r.location || '—'}
            </div>
            <div className="day-actions">
              <Button variant="primary small" onClick={() => onOpenRecord(r)}>
                เปิดรายละเอียด
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Modal>
  )
}
