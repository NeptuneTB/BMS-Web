import { useState } from 'react'
import { usePermission } from '../../hooks/usePermission'
import NotificationRules from './NotificationRules'
import RolesPermissions from './RolesPermissions'

/** ตั้งค่า: กฎแจ้งเตือน / สิทธิ์ตามบทบาท */
export default function Settings() {
  const perm = usePermission()
  const tabs = [
    ...(perm.canNotificationRules() ? [{ key: 'rules', label: 'กฎแจ้งเตือน' }] : []),
    ...(perm.canManageRoles() ? [{ key: 'roles', label: 'สิทธิ์ตามบทบาท' }] : []),
  ]
  const [tab, setTab] = useState(tabs[0]?.key ?? 'rules')

  return (
    <div className="card">
      <h1 className="page-title">ตั้งค่า</h1>
      <div className="tabs">
        {tabs.map((t) => (
          <button key={t.key} type="button" className={'tab' + (tab === t.key ? ' active' : '')} onClick={() => setTab(t.key)}>
            {t.label}
          </button>
        ))}
      </div>
      <div className="page-body">{tab === 'roles' ? <RolesPermissions /> : <NotificationRules />}</div>
    </div>
  )
}
