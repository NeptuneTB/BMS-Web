import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '../../api/query-keys'
import { getNotificationRules, updateNotificationRule } from '../../api/settings.api'
import Button from '../../components/ui/Button'
import { ROLE_NAME } from '../../constants/manage'
import { toast } from '../../hooks/useToast'
import type { NotificationRule } from '../../types/notification'
import type { Role } from '../../types/user'

const ROLES: Role[] = ['SUPER_ADMIN', 'ADMIN', 'TECHNICIAN', 'VIEWER']

/** กฎแจ้งเตือน 1 แถว (แก้แล้วกดบันทึก) */
function RuleRow({ rule, onSaved }: { rule: NotificationRule; onSaved: () => void }) {
  const [enabled, setEnabled] = useState(rule.enabled)
  const [days, setDays] = useState(rule.daysBefore.join(', '))
  const [roles, setRoles] = useState<Role[]>(rule.recipientRoles)
  const [busy, setBusy] = useState(false)
  const dirty =
    enabled !== rule.enabled ||
    (rule.days && days.replace(/\s/g, '') !== rule.daysBefore.join(',')) ||
    (rule.roles && [...roles].sort().join() !== [...rule.recipientRoles].sort().join())

  async function save() {
    let daysBefore: number[] | undefined
    if (rule.days) {
      daysBefore = [...new Set(days.split(/[,\s]+/).filter(Boolean).map(Number))]
      if (!daysBefore.length || daysBefore.some((d) => !Number.isInteger(d) || d < 0 || d > 365))
        return toast('จำนวนวันต้องเป็นตัวเลข 0–365 คั่นด้วย , (0 = วันครบกำหนด)', 'err')
    }
    setBusy(true)
    try {
      await updateNotificationRule(rule.type, { enabled, ...(daysBefore ? { daysBefore } : {}), ...(rule.roles ? { recipientRoles: roles } : {}) })
      toast('บันทึกกฎแจ้งเตือนแล้ว')
      onSaved()
    } catch (e) {
      toast(e instanceof Error ? e.message : 'บันทึกไม่สำเร็จ', 'err')
    } finally {
      setBusy(false)
    }
  }

  return (
    <tr>
      <td>
        <label className="chk">
          <input type="checkbox" checked={enabled} onChange={(e) => setEnabled(e.target.checked)} />
          <b>{rule.label}</b>
        </label>
      </td>
      <td>
        {rule.days ? (
          <input className="in" style={{ width: 130 }} value={days} onChange={(e) => setDays(e.target.value)} aria-label="เตือนล่วงหน้า (วัน)" />
        ) : (
          <span className="muted">—</span>
        )}
      </td>
      <td>
        {rule.roles ? (
          <div className="chips">
            {ROLES.map((r) => (
              <label key={r} className="chk chip">
                <input type="checkbox" checked={roles.includes(r)} onChange={(e) => setRoles(e.target.checked ? [...roles, r] : roles.filter((x) => x !== r))} />
                {ROLE_NAME[r]}
              </label>
            ))}
          </div>
        ) : (
          <span className="muted">{rule.recipients}</span>
        )}
      </td>
      <td>
        <Button variant="small primary" disabled={!dirty || busy} onClick={save}>
          บันทึก
        </Button>
      </td>
    </tr>
  )
}

/** Settings > กฎแจ้งเตือน (กระดิ่งบนเว็บเท่านั้น) */
export default function NotificationRules() {
  const qc = useQueryClient()
  const { data: rules = [], error } = useQuery({ queryKey: [...queryKeys.settings, 'notification-rules'], queryFn: getNotificationRules })
  if (error) return <div className="notice err">{error instanceof Error ? error.message : 'โหลดข้อมูลไม่สำเร็จ'}</div>
  return (
    <>
      <p className="muted">
        ใกล้ถึงกำหนด / เลยกำหนด: Worker ตรวจทุก 15 นาที — เตือนครั้งเดียวต่อช่วง (เช่น 7, 3, 1, 0 วันก่อนกำหนด) · ชนิดอื่นแจ้งทันทีเมื่อเกิดเหตุการณ์
      </p>
      <table className="simple-table">
        <thead>
          <tr>
            <th>แจ้งเตือน</th>
            <th>เตือนล่วงหน้า (วัน)</th>
            <th>ผู้รับ</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {rules.map((r) => (
            <RuleRow key={`${r.type}:${r.updatedAt}`} rule={r} onSaved={() => qc.invalidateQueries({ queryKey: queryKeys.settings })} />
          ))}
        </tbody>
      </table>
    </>
  )
}
