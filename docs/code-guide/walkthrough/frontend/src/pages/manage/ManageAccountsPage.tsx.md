# `frontend/src/pages/manage/ManageAccountsPage.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/pages/manage/ManageAccountsPage.tsx`](../../../../../../../frontend/src/pages/manage/ManageAccountsPage.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

หน้าจัดการบัญชี (ใช้ร่วมกันทั้ง 3 กลุ่ม: ช่าง / ผู้ใช้ทั่วไป / Admin) — ตารางรายชื่อ ปุ่ม Add และแผงจัดการด้านขวา

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (25 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 26**

```tsx
import { useState } from 'react'
```

ดึง useState

**บรรทัด 27**

```tsx
import { useQuery, useQueryClient } from '@tanstack/react-query'
```

ดึงตัวโหลดข้อมูลและตัวสั่งโหลดใหม่

**บรรทัด 28**

```tsx
import { listUsers } from '../../api/users.api'
```

ดึงฟังก์ชันขอรายชื่อบัญชี

**บรรทัด 29**

```tsx
import { queryKeys } from '../../api/query-keys'
```

ดึงชื่อเรียกกลางของข้อมูล

**บรรทัด 30**

```tsx
import Button from '../../components/ui/Button'
```

ดึงปุ่ม

**บรรทัด 31**

```tsx
import { MANAGE, ROLE_NAME } from '../../constants/manage'
```

ดึงข้อมูลกลุ่มหน้าจัดการ และชื่อบทบาท

**บรรทัด 32**

```tsx
import ListTable from '../../components/ui/ListTable'
```

ดึงตารางมาตรฐาน

**บรรทัด 33**

```tsx
import { useAuth } from '../../hooks/useAuth'
```

ดึงทางลัดระบบล็อกอิน

**บรรทัด 34**

```tsx
import type { ManageKind } from '../../types/user'
```

ดึงนิยามกลุ่มหน้าจัดการ

**บรรทัด 35**

```tsx
import { fullName } from '../../utils/labels'
```

ดึงตัวช่วยชื่อ-นามสกุล

**บรรทัด 36**

```tsx
import AccountForm from './AccountForm'
```

ดึงฟอร์มเพิ่มบัญชี

**บรรทัด 37**

```tsx
import ManagePanel from './ManagePanel'
```

ดึงแผงจัดการบัญชี

**บรรทัด 39–41**

```tsx
type ManageAccountsPageProps = {
  kind: ManageKind
}
```

รับค่า kind — กลุ่มของหน้านี้ (admin / technician / viewer)

**บรรทัด 43**

```tsx
type PanelState = { kind: 'add' } | { kind: 'detail'; id: string } | null
```

แผงที่เปิดอยู่: ฟอร์มเพิ่ม / รายละเอียดบัญชี / ไม่เปิด

**บรรทัด 45**

```tsx
/** จัดการบัญชีช่าง / ผู้ใช้ทั่วไป / Admin */
```

คอมเมนต์

**บรรทัด 46**

```tsx
export default function ManageAccountsPage({ kind }: ManageAccountsPageProps) {
```

ประกาศหน้า ManageAccountsPage

**บรรทัด 47**

```tsx
  const qc = useQueryClient()
```

หยิบตัวสั่งโหลดใหม่

**บรรทัด 48**

```tsx
  const { user: me } = useAuth()
```

หยิบผู้ใช้ที่ล็อกอินอยู่ (ตั้งชื่อว่า me)

**บรรทัด 49**

```tsx
  const [panel, setPanel] = useState<PanelState>(null)
```

แผงที่เปิดอยู่

**บรรทัด 51**

```tsx
  /** โหลดรายการบัญชี */
```

คอมเมนต์

**บรรทัด 52–55**

```tsx
  const { data: accounts = [], isLoading } = useQuery({
    queryKey: [...queryKeys.users, 'list', kind],
    queryFn: () => listUsers(MANAGE[kind].roles),
  })
```

โหลดรายชื่อบัญชีเฉพาะบทบาทในกลุ่มนี้ (กลุ่ม admin = Super Admin + Admin)

**บรรทัด 57–60**

```tsx
  /** เปิดแผงจัดการบัญชี */
  function selectAccount(id: string) {
    setPanel({ kind: 'detail', id })
  }
```

selectAccount — เปิดแผงจัดการบัญชีที่กด

**บรรทัด 62–65**

```tsx
  /** เพิ่มบัญชี */
  function openAddAccount() {
    setPanel({ kind: 'add' })
  }
```

openAddAccount — เปิดฟอร์มเพิ่ม

**บรรทัด 67**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 68**

```tsx
    <div className="card">
```

การ์ดหน้า

**บรรทัด 69–74**

```tsx
      <div className="title-row">
        <h1 className="page-title">{MANAGE[kind].title}</h1>
        <Button icon="plus" className="add-btn" onClick={openAddAccount}>
          Add
        </Button>
      </div>
```

แถวหัว: ชื่อหน้าตามกลุ่ม และปุ่ม Add

**บรรทัด 75–82**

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

**บรรทัด 83–91**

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

**บรรทัด 92–93**

```tsx
        selectedKey={panel?.kind === 'detail' ? panel.id : null}
        onRowClick={selectAccount}
```

ไฮไลต์บัญชีที่เปิดอยู่ และกดแถวแล้วเปิดแผง

**บรรทัด 94**

```tsx
      />
```

ปิดตาราง

**บรรทัด 96–105**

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

**บรรทัด 106**

```tsx
      {panel?.kind === 'detail' && <ManagePanel key={panel.id} kind={kind} accountId={panel.id} onClose={() => setPanel(null)} />}
```

ถ้าเปิดรายละเอียด แสดงแผงจัดการบัญชี (key ผูกกับรหัส เปลี่ยนบัญชีแล้วแผงเริ่มใหม่)

**บรรทัด 107–109**

```tsx
    </div>
  )
}
```

ปิดการ์ด ปิดการส่งคืน และปิดหน้า
