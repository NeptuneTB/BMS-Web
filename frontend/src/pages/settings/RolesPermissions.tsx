import { Fragment, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '../../api/query-keys'
import { getRolePermissions, setRolePermissions } from '../../api/settings.api'
import Button from '../../components/ui/Button'
import { ROLE_NAME } from '../../constants/manage'
import { useAuth } from '../../hooks/useAuth'
import { toast } from '../../hooks/useToast'
import type { Permission } from '../../types/permission'
import type { Role } from '../../types/user'

/** Settings > สิทธิ์ตามบทบาท (Super Admin) — ติ๊กแล้วกดบันทึกทีละบทบาท, สิทธิ์ที่ล็อกเปลี่ยนไม่ได้ */
export default function RolesPermissions() {
  const qc = useQueryClient()
  const { refresh } = useAuth()
  const { data, error } = useQuery({ queryKey: [...queryKeys.settings, 'roles'], queryFn: getRolePermissions })
  // แก้ไขที่ยังไม่บันทึก: role -> ชุดสิทธิ์
  const [draft, setDraft] = useState<Partial<Record<Role, Set<Permission>>>>({})
  const [busy, setBusy] = useState(false)

  if (error) return <div className="notice err">{error instanceof Error ? error.message : 'โหลดข้อมูลไม่สำเร็จ'}</div>
  if (!data) return <p className="muted">กำลังโหลด...</p>

  const current = (role: Role) => draft[role] ?? new Set(data.roles.find((r) => r.role === role)?.permissions ?? [])
  const toggle = (role: Role, p: Permission, on: boolean) => {
    const next = new Set(current(role))
    if (on) next.add(p)
    else next.delete(p)
    setDraft({ ...draft, [role]: next })
  }
  const dirtyRoles = (Object.keys(draft) as Role[]).filter((r) => {
    const saved = data.roles.find((x) => x.role === r)?.permissions ?? []
    const d = draft[r]!
    return d.size !== saved.length || saved.some((p) => !d.has(p))
  })

  async function save() {
    setBusy(true)
    try {
      for (const r of dirtyRoles) await setRolePermissions(r, [...draft[r]!])
      toast('บันทึกสิทธิ์แล้ว — มีผลกับผู้ใช้ทุกคนในบทบาทนั้นภายใน 30 วินาที')
      setDraft({})
      await qc.invalidateQueries({ queryKey: queryKeys.settings })
      await refresh() // สิทธิ์ของตัวเองอาจเปลี่ยน
    } catch (e) {
      toast(e instanceof Error ? e.message : 'บันทึกไม่สำเร็จ', 'err')
    } finally {
      setBusy(false)
    }
  }

  const roles = data.roles.map((r) => r.role)
  const groups = [...new Set(data.permissions.map((p) => p.group))]

  return (
    <>
      <p className="muted">การดูข้อมูล (อุปกรณ์ / Request / ปฏิทิน / Work Order) ทุกบทบาทที่ล็อกอินทำได้เสมอ · 🔒 = ล็อกไว้กันล็อกตัวเองออกจากระบบ</p>
      <table className="simple-table perm-table">
        <thead>
          <tr>
            <th>สิทธิ์</th>
            {roles.map((r) => (
              <th key={r} className="c">
                {ROLE_NAME[r]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {groups.map((g) => (
            <Fragment key={g}>
              <tr className="group">
                <td colSpan={roles.length + 1}>{g}</td>
              </tr>
              {data.permissions
                .filter((p) => p.group === g)
                .map((p) => (
                  <tr key={p.key}>
                    <td>
                      {p.label} {p.locked && '🔒'}
                      <div className="muted" style={{ fontSize: 12 }}>
                        {p.key}
                      </div>
                    </td>
                    {roles.map((r) => (
                      <td key={r} className="c">
                        <input
                          type="checkbox"
                          aria-label={`${p.label} — ${ROLE_NAME[r]}`}
                          disabled={p.locked}
                          checked={current(r).has(p.key)}
                          onChange={(e) => toggle(r, p.key, e.target.checked)}
                        />
                      </td>
                    ))}
                  </tr>
                ))}
            </Fragment>
          ))}
        </tbody>
      </table>
      <div className="f-actions" style={{ justifyContent: 'flex-start', marginTop: 14, display: 'flex', gap: 8 }}>
        <Button variant="primary" disabled={!dirtyRoles.length || busy} onClick={save}>
          บันทึก
        </Button>
        <Button disabled={!dirtyRoles.length || busy} onClick={() => setDraft({})}>
          ยกเลิกการแก้ไข
        </Button>
      </div>
    </>
  )
}
