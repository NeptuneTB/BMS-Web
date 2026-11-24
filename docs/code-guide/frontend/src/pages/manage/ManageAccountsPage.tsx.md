# `frontend/src/pages/manage/ManageAccountsPage.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/manage/`](README.md) · ไฟล์จริง: [`frontend/src/pages/manage/ManageAccountsPage.tsx`](../../../../../../frontend/src/pages/manage/ManageAccountsPage.tsx)

## ไฟล์นี้ทำอะไร

หน้าจัดการบัญชี (ใช้ร่วมกันทั้ง 3 กลุ่ม: ช่าง / ผู้ใช้ทั่วไป / Admin) — ตารางรายชื่อ ปุ่ม Add และแผงจัดการด้านขวา

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/api/query-keys.ts`](../../api/query-keys.ts.md)
- [`frontend/src/api/users.api.ts`](../../api/users.api.ts.md)
- [`frontend/src/components/ui/Button.tsx`](../../components/ui/Button.tsx.md)
- [`frontend/src/components/ui/ListTable.tsx`](../../components/ui/ListTable.tsx.md)
- [`frontend/src/constants/manage.ts`](../../constants/manage.ts.md)
- [`frontend/src/hooks/useAuth.ts`](../../hooks/useAuth.ts.md)
- [`frontend/src/pages/manage/AccountForm.tsx`](AccountForm.tsx.md)
- [`frontend/src/pages/manage/ManagePanel.tsx`](ManagePanel.tsx.md)
- [`frontend/src/types/user.ts`](../../types/user.ts.md)
- [`frontend/src/utils/labels.ts`](../../utils/labels.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/pages/manage-admin/index.tsx`](../manage-admin/index.tsx.md)
- [`frontend/src/pages/manage-tech/index.tsx`](../manage-tech/index.tsx.md)
- [`frontend/src/pages/manage-user/index.tsx`](../manage-user/index.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import { useState } from 'react'
```

ดึง useState

**บรรทัด 2**

```tsx
import { useQuery, useQueryClient } from '@tanstack/react-query'
```

ดึงตัวโหลดข้อมูลและตัวสั่งโหลดใหม่

**บรรทัด 3**

```tsx
import { listUsers } from '../../api/users.api'
```

ดึงฟังก์ชันขอรายชื่อบัญชี

**บรรทัด 4**

```tsx
import { queryKeys } from '../../api/query-keys'
```

ดึงชื่อเรียกกลางของข้อมูล

**บรรทัด 5**

```tsx
import Button from '../../components/ui/Button'
```

ดึงปุ่ม

**บรรทัด 6**

```tsx
import { MANAGE, ROLE_NAME } from '../../constants/manage'
```

ดึงข้อมูลกลุ่มหน้าจัดการ และชื่อบทบาท

**บรรทัด 7**

```tsx
import ListTable from '../../components/ui/ListTable'
```

ดึงตารางมาตรฐาน

**บรรทัด 8**

```tsx
import { useAuth } from '../../hooks/useAuth'
```

ดึงทางลัดระบบล็อกอิน

**บรรทัด 9**

```tsx
import type { ManageKind } from '../../types/user'
```

ดึงนิยามกลุ่มหน้าจัดการ

**บรรทัด 10**

```tsx
import { fullName } from '../../utils/labels'
```

ดึงตัวช่วยชื่อ-นามสกุล

**บรรทัด 11**

```tsx
import AccountForm from './AccountForm'
```

ดึงฟอร์มเพิ่มบัญชี

**บรรทัด 12**

```tsx
import ManagePanel from './ManagePanel'
```

ดึงแผงจัดการบัญชี

**บรรทัด 14–16**

```tsx
type ManageAccountsPageProps = {
  kind: ManageKind
}
```

รับค่า kind — กลุ่มของหน้านี้ (admin / technician / viewer)

**บรรทัด 18**

```tsx
type PanelState = { kind: 'add' } | { kind: 'detail'; id: string } | null
```

แผงที่เปิดอยู่: ฟอร์มเพิ่ม / รายละเอียดบัญชี / ไม่เปิด

**บรรทัด 20**

```tsx
/** จัดการบัญชีช่าง / ผู้ใช้ทั่วไป / Admin */
```

คอมเมนต์

**บรรทัด 21**

```tsx
export default function ManageAccountsPage({ kind }: ManageAccountsPageProps) {
```

ประกาศหน้า ManageAccountsPage

**บรรทัด 22**

```tsx
  const qc = useQueryClient()
```

หยิบตัวสั่งโหลดใหม่

**บรรทัด 23**

```tsx
  const { user: me } = useAuth()
```

หยิบผู้ใช้ที่ล็อกอินอยู่ (ตั้งชื่อว่า me)

**บรรทัด 24**

```tsx
  const [panel, setPanel] = useState<PanelState>(null)
```

แผงที่เปิดอยู่

**บรรทัด 26**

```tsx
  /** โหลดรายการบัญชี */
```

คอมเมนต์

**บรรทัด 27–30**

```tsx
  const { data: accounts = [], isLoading } = useQuery({
    queryKey: [...queryKeys.users, 'list', kind],
    queryFn: () => listUsers(MANAGE[kind].roles),
  })
```

โหลดรายชื่อบัญชีเฉพาะบทบาทในกลุ่มนี้ (กลุ่ม admin = Super Admin + Admin)

**บรรทัด 32–35**

```tsx
  /** เปิดแผงจัดการบัญชี */
  function selectAccount(id: string) {
    setPanel({ kind: 'detail', id })
  }
```

selectAccount — เปิดแผงจัดการบัญชีที่กด

**บรรทัด 37–40**

```tsx
  /** เพิ่มบัญชี */
  function openAddAccount() {
    setPanel({ kind: 'add' })
  }
```

openAddAccount — เปิดฟอร์มเพิ่ม

**บรรทัด 42**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 43**

```tsx
    <div className="card">
```

การ์ดหน้า

**บรรทัด 44–49**

```tsx
      <div className="title-row">
        <h1 className="page-title">{MANAGE[kind].title}</h1>
        <Button icon="plus" className="add-btn" onClick={openAddAccount}>
          Add
        </Button>
      </div>
```

แถวหัว: ชื่อหน้าตามกลุ่ม และปุ่ม Add

**บรรทัด 50–57**

```tsx
      <ListTable
        loading={isLoading}
        cols={[
          { label: 'ID', cls: 'c-id' },
          { label: 'Name' },
          { label: 'Employee ID', cls: 'c-mid' },
          { label: 'Job title' },
        ]}
```

ตาราง: คอลัมน์ ID, Name, Employee ID, Job title

**บรรทัด 58–66**

```tsx
        rows={accounts.map((a, i) => ({
          key: a.id,
          cells: [
            String(i + 1),
            fullName(a) + (a.id === me?.id ? ' (you)' : ''),
            a.empId,
            kind === 'admin' ? `${a.jobTitle || ''} · ${ROLE_NAME[a.role]}` : a.jobTitle,
          ],
        }))}
```

แปลงบัญชีเป็นแถว: ลำดับ, ชื่อ (ต่อท้าย "(you)" ถ้าเป็นตัวเอง), รหัสพนักงาน, ตำแหน่ง (กลุ่ม admin ต่อท้ายด้วยบทบาท เช่น "· Super Admin")

**บรรทัด 67–68**

```tsx
        selectedKey={panel?.kind === 'detail' ? panel.id : null}
        onRowClick={selectAccount}
```

ไฮไลต์บัญชีที่เปิดอยู่ และกดแถวแล้วเปิดแผง

**บรรทัด 69**

```tsx
      />
```

ปิดตาราง

**บรรทัด 71–80**

```tsx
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
```

ถ้าเปิดฟอร์มเพิ่ม: ปิด → ปิดแผง / เพิ่มสำเร็จ → สั่งโหลดรายชื่อใหม่ แล้วเปิดแผงของบัญชีใหม่

**บรรทัด 81**

```tsx
      {panel?.kind === 'detail' && <ManagePanel key={panel.id} kind={kind} accountId={panel.id} onClose={() => setPanel(null)} />}
```

ถ้าเปิดรายละเอียด แสดงแผงจัดการบัญชี (key ผูกกับรหัส เปลี่ยนบัญชีแล้วแผงเริ่มใหม่)

**บรรทัด 82–84**

```tsx
    </div>
  )
}
```

ปิดการ์ด ปิดการส่งคืน และปิดหน้า
