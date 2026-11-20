import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { listAccounts } from '../../api/accounts.api'
import { queryKeys } from '../../api/query-keys'
import Button from '../../components/ui/Button'
import { MANAGE } from '../../constants/manage'
import ListTable from '../../components/ui/ListTable'
import { useAuth } from '../../hooks/useAuth'
import type { Role } from '../../types/account'
import { fullName } from '../../utils/labels'
import AccountForm from './AccountForm'
import ManagePanel from './ManagePanel'

type ManageAccountsPageProps = {
  kind: Role
}

type PanelState = { kind: 'add' } | { kind: 'detail'; id: string } | null

/** จัดการบัญชีช่าง / ผู้ใช้ทั่วไป / Admin */
export default function ManageAccountsPage({ kind }: ManageAccountsPageProps) {
  const qc = useQueryClient()
  const { user: me } = useAuth()
  const [panel, setPanel] = useState<PanelState>(null)

  /** โหลดรายการบัญชี */
  const { data: accounts = [], isLoading } = useQuery({
    queryKey: [...queryKeys.accounts, 'list', kind],
    queryFn: () => listAccounts(kind),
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
            kind === 'admin' ? `${a.jobTitle || ''} · Level ${a.level}` : a.jobTitle,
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
            qc.invalidateQueries({ queryKey: queryKeys.accounts })
            setPanel(id ? { kind: 'detail', id } : null)
          }}
        />
      )}
      {panel?.kind === 'detail' && <ManagePanel key={panel.id} kind={kind} accountId={panel.id} onClose={() => setPanel(null)} />}
    </div>
  )
}
