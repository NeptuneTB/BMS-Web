/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   หน้าจัดการบัญชี (ใช้ร่วมกันทั้งกลุ่มช่าง / ผู้ใช้ทั่วไป / Admin): ตารางรายชื่อ ปุ่มเพิ่ม
 *   และเปิดแผงจัดการ
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - api/query-keys.ts
 *   - api/users.api.ts
 *   - components/ui/Button.tsx
 *   - components/ui/ListTable.tsx
 *   - constants/manage.ts
 *   - hooks/useAuth.ts
 *   - pages/manage/AccountForm.tsx
 *   - pages/manage/ManagePanel.tsx
 *   - types/user.ts
 *   - utils/labels.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - pages/manage-admin/index.tsx
 *   - pages/manage-tech/index.tsx
 *   - pages/manage-user/index.tsx
 * ── จบคู่มือไฟล์ ──
 */
import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { listUsers } from '../../api/users.api'
import { queryKeys } from '../../api/query-keys'
import Button from '../../components/ui/Button'
import { MANAGE, ROLE_NAME } from '../../constants/manage'
import ListTable from '../../components/ui/ListTable'
import { useAuth } from '../../hooks/useAuth'
import type { ManageKind } from '../../types/user'
import { fullName } from '../../utils/labels'
import AccountForm from './AccountForm'
import ManagePanel from './ManagePanel'

type ManageAccountsPageProps = {
  kind: ManageKind
}

type PanelState = { kind: 'add' } | { kind: 'detail'; id: string } | null

/** จัดการบัญชีช่าง / ผู้ใช้ทั่วไป / Admin */
export default function ManageAccountsPage({ kind }: ManageAccountsPageProps) {
  const qc = useQueryClient()
  const { user: me } = useAuth()
  const [panel, setPanel] = useState<PanelState>(null)

  /** โหลดรายการบัญชี */
  const { data: accounts = [], isLoading } = useQuery({
    queryKey: [...queryKeys.users, 'list', kind],
    queryFn: () => listUsers(MANAGE[kind].roles),
  })

  /** เปิดแผงจัดการบัญชี */
  function selectAccount(id: string) {
    setPanel({ kind: 'detail', id })
  }

  /** เพิ่มบัญชี */
  function openAddAccount() {
    setPanel({ kind: 'add' })
  }

  return (
    <div className="card">
      <div className="title-row">
        <h1 className="page-title">{MANAGE[kind].title}</h1>
        <Button icon="plus" className="add-btn" onClick={openAddAccount}>
          Add
        </Button>
      </div>
      <ListTable
        loading={isLoading}
        cols={[
          { label: 'ID', cls: 'c-id' },
          { label: 'Name' },
          { label: 'Employee ID', cls: 'c-mid' },
          { label: 'Job title' },
        ]}
        rows={accounts.map((a, i) => ({
          key: a.id,
          cells: [
            String(i + 1),
            fullName(a) + (a.id === me?.id ? ' (you)' : ''),
            a.empId,
            kind === 'admin' ? `${a.jobTitle || ''} · ${ROLE_NAME[a.role]}` : a.jobTitle,
          ],
        }))}
        selectedKey={panel?.kind === 'detail' ? panel.id : null}
        onRowClick={selectAccount}
      />

      {panel?.kind === 'add' && (
        <AccountForm
          kind={kind}
          onClose={() => setPanel(null)}
          onDone={(id) => {
            qc.invalidateQueries({ queryKey: queryKeys.users })
            setPanel(id ? { kind: 'detail', id } : null)
          }}
        />
      )}
      {panel?.kind === 'detail' && <ManagePanel key={panel.id} kind={kind} accountId={panel.id} onClose={() => setPanel(null)} />}
    </div>
  )
}
