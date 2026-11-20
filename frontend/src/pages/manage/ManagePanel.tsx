import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { activateAccount, deleteAccount, getAccount, resetPassword, suspendAccount, updateAccount } from '../../api/accounts.api'
import { queryKeys } from '../../api/query-keys'
import EmptyState from '../../components/common/EmptyState'
import KvRow from '../../components/detail/KvRow'
import SectionHeader from '../../components/detail/SectionHeader'
import SlidePanel from '../../components/detail/SlidePanel'
import Button from '../../components/ui/Button'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import Icon from '../../components/ui/Icon'
import MenuItem from '../../components/ui/MenuItem'
import Modal from '../../components/ui/Modal'
import PopupMenu from '../../components/ui/PopupMenu'
import { MANAGE } from '../../constants/manage'
import { useAuth } from '../../hooks/useAuth'
import { toast } from '../../hooks/useToast'
import type { Account, Role } from '../../types/account'
import { fullName } from '../../utils/labels'

type ManagePanelProps = {
  kind: Role
  accountId: string
  onClose: () => void
}

type ProfileDraft = Pick<Account, 'firstName' | 'lastName' | 'empId' | 'jobTitle' | 'company'>
type AccountDraft = Pick<Account, 'username' | 'level'>

/** แผงจัดการบัญชี: แก้ไข / ระงับ / รีเซ็ตรหัสผ่าน / ลบ */
export default function ManagePanel({ kind, accountId, onClose }: ManagePanelProps) {
  const qc = useQueryClient()
  const { user: me } = useAuth()
  const [profile, setProfile] = useState<ProfileDraft | null>(null)
  const [acc, setAcc] = useState<AccountDraft | null>(null)
  const [moreAnchor, setMoreAnchor] = useState<HTMLElement | null>(null)
  const [pwOpen, setPwOpen] = useState(false)
  const [newPw, setNewPw] = useState('')
  const [confirmDelete, setConfirmDelete] = useState(false)

  const { data: a, isLoading } = useQuery({
    queryKey: [...queryKeys.accounts, accountId],
    queryFn: () => getAccount(accountId),
  })
  const isSelf = !!a && a.id === me?.id
  const reload = () => qc.invalidateQueries({ queryKey: queryKeys.accounts })

  /** เรียก API แล้วแจ้ง error เป็น toast */
  async function run(fn: () => Promise<void>) {
    try {
      await fn()
    } catch (e) {
      toast(e instanceof Error ? e.message : 'ทำรายการไม่สำเร็จ', 'err')
    }
  }

  /** บันทึกการแก้ไข */
  async function handleSave(patch: Partial<Account>, done: () => void) {
    await run(async () => {
      await updateAccount(accountId, patch)
      done()
      reload()
      toast('บันทึกข้อมูลแล้ว')
    })
  }

  /** ระงับ / เปิดใช้งาน */
  async function handleToggleActive() {
    if (!a) return
    await run(async () => {
      if (a.active) await suspendAccount(a.id)
      else await activateAccount(a.id)
      reload()
      toast(a.active ? 'ระงับบัญชีแล้ว' : 'เปิดใช้งานบัญชีแล้ว')
    })
  }

  /** รีเซ็ตรหัสผ่าน */
  async function handleResetPassword() {
    if (newPw.length < 6) return toast('รหัสผ่านอย่างน้อย 6 ตัวอักษร', 'err')
    await run(async () => {
      await resetPassword(accountId, newPw)
      setPwOpen(false)
      setNewPw('')
      toast('รีเซ็ตรหัสผ่านแล้ว')
    })
  }

  /** ลบบัญชี */
  async function handleDelete() {
    setConfirmDelete(false)
    await run(async () => {
      await deleteAccount(accountId)
      reload()
      toast('ลบบัญชีแล้ว')
      onClose()
    })
  }

  const roleTxt = !a ? '' : a.role === 'admin' ? `Admin (Level ${a.level})` : a.role === 'tech' ? 'Technician' : 'User'
  const input = <T extends object>(draft: T, setDraft: (v: T) => void, key: keyof T) => (
    <input className="in" value={String(draft[key] ?? '')} onChange={(e) => setDraft({ ...draft, [key]: e.target.value })} />
  )

  const head = a && (
    <>
      <div className="p-date">
        <span>
          {fullName(a)} ({a.username})
        </span>
      </div>
      <div className="p-spacer" />
      <div className="split">
        <span className="split-l">More</span>
        <button className="split-r" type="button" aria-label="More actions" onClick={(e) => setMoreAnchor(moreAnchor ? null : e.currentTarget.parentElement)}>
          <Icon name="chevron" size={16} />
        </button>
      </div>
      <PopupMenu anchor={moreAnchor} onClose={() => setMoreAnchor(null)}>
        <MenuItem label="Reset password" onClick={() => setPwOpen(true)} />
        <MenuItem label={a.active ? 'Disable account' : 'Enable account'} disabled={isSelf} onClick={handleToggleActive} />
        <MenuItem label="Delete account" danger disabled={isSelf} onClick={() => setConfirmDelete(true)} />
      </PopupMenu>
    </>
  )

  return (
    <SlidePanel open onClose={onClose} head={head}>
      {isLoading ? (
        <EmptyState message="กำลังโหลด..." />
      ) : !a ? (
        <EmptyState message="ไม่พบข้อมูลบัญชี" />
      ) : (
        <>
          <div className="p-devname">
            {MANAGE[kind].singular} account · ID {a.id}
          </div>

          <section className="sec">
            <SectionHeader
              title="Profile"
              editable
              editing={!!profile}
              onEdit={() => setProfile({ firstName: a.firstName, lastName: a.lastName, empId: a.empId, jobTitle: a.jobTitle, company: a.company })}
              onCancel={() => setProfile(null)}
              onSave={() => {
                if (!profile?.firstName.trim()) return toast('กรุณากรอก First name', 'err')
                handleSave(profile, () => setProfile(null))
              }}
            />
            <table className="kv">
              <tbody>
                {profile ? (
                  <>
                    <KvRow label="First name">{input(profile, setProfile, 'firstName')}</KvRow>
                    <KvRow label="Last name">{input(profile, setProfile, 'lastName')}</KvRow>
                    <KvRow label="Employee ID">{input(profile, setProfile, 'empId')}</KvRow>
                    <KvRow label="Job title">{input(profile, setProfile, 'jobTitle')}</KvRow>
                    <KvRow label="Company">{input(profile, setProfile, 'company')}</KvRow>
                  </>
                ) : (
                  <>
                    <KvRow label="First name">{a.firstName}</KvRow>
                    <KvRow label="Last name">{a.lastName}</KvRow>
                    <KvRow label="Employee ID">{a.empId}</KvRow>
                    <KvRow label="Job title">{a.jobTitle}</KvRow>
                    <KvRow label="Company">{a.company}</KvRow>
                  </>
                )}
              </tbody>
            </table>
          </section>

          <section className="sec">
            <SectionHeader
              title="Account"
              editable
              editing={!!acc}
              onEdit={() => setAcc({ username: a.username, level: a.level })}
              onCancel={() => setAcc(null)}
              onSave={() => acc && handleSave({ ...acc, username: acc.username.trim() }, () => setAcc(null))}
            />
            <table className="kv">
              <tbody>
                {acc ? (
                  <>
                    <KvRow label="Username">{input(acc, setAcc, 'username')}</KvRow>
                    <KvRow label="Role">{roleTxt}</KvRow>
                    {a.role === 'admin' && (
                      <KvRow label="Level">
                        <select className="in" disabled={isSelf} value={acc.level ?? 2} onChange={(e) => setAcc({ ...acc, level: Number(e.target.value) as 1 | 2 })}>
                          <option value={1}>Level 1 — จัดการบัญชี Admin ได้</option>
                          <option value={2}>Level 2 — จัดการบัญชี Admin ไม่ได้</option>
                        </select>
                      </KvRow>
                    )}
                  </>
                ) : (
                  <>
                    <KvRow label="Username">{a.username}</KvRow>
                    <KvRow label="Role">{roleTxt}</KvRow>
                  </>
                )}
              </tbody>
            </table>
          </section>

          <Modal
            open={pwOpen}
            title={`Reset password — ${a.username}`}
            onClose={() => setPwOpen(false)}
            footer={
              <>
                <Button onClick={() => setPwOpen(false)}>Cancel</Button>
                <Button variant="primary" onClick={handleResetPassword}>
                  Reset
                </Button>
              </>
            }
          >
            <label className="fld">
              New password
              <input className="in" type="text" autoComplete="off" placeholder="รหัสผ่านใหม่ (อย่างน้อย 6 ตัวอักษร)" value={newPw} onChange={(e) => setNewPw(e.target.value)} />
            </label>
          </Modal>
          <ConfirmDialog
            open={confirmDelete}
            message={`ลบบัญชี "${fullName(a)}" (${a.username}) ถาวร?`}
            okLabel="Delete"
            danger
            onConfirm={handleDelete}
            onCancel={() => setConfirmDelete(false)}
          />
        </>
      )}
    </SlidePanel>
  )
}
