# `frontend/src/pages/manage/ManagePanel.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/manage/`](README.md) · ไฟล์จริง: [`frontend/src/pages/manage/ManagePanel.tsx`](../../../../../../frontend/src/pages/manage/ManagePanel.tsx)

## ไฟล์นี้ทำอะไร

แผงจัดการบัญชี 1 คน (ด้านขวา): ดู/แก้ข้อมูลส่วนตัว, แก้ Username และบทบาท (เฉพาะกลุ่ม Admin),
และเมนู More: รีเซ็ตรหัสผ่าน / ระงับหรือเปิดใช้งาน / ลบบัญชี (ทำกับบัญชีตัวเองไม่ได้)

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/api/query-keys.ts`](../../api/query-keys.ts.md)
- [`frontend/src/api/users.api.ts`](../../api/users.api.ts.md)
- [`frontend/src/components/common/EmptyState.tsx`](../../components/common/EmptyState.tsx.md)
- [`frontend/src/components/detail/KvRow.tsx`](../../components/detail/KvRow.tsx.md)
- [`frontend/src/components/detail/SectionHeader.tsx`](../../components/detail/SectionHeader.tsx.md)
- [`frontend/src/components/detail/SlidePanel.tsx`](../../components/detail/SlidePanel.tsx.md)
- [`frontend/src/components/ui/Button.tsx`](../../components/ui/Button.tsx.md)
- [`frontend/src/components/ui/ConfirmDialog.tsx`](../../components/ui/ConfirmDialog.tsx.md)
- [`frontend/src/components/ui/Icon.tsx`](../../components/ui/Icon.tsx.md)
- [`frontend/src/components/ui/MenuItem.tsx`](../../components/ui/MenuItem.tsx.md)
- [`frontend/src/components/ui/Modal.tsx`](../../components/ui/Modal.tsx.md)
- [`frontend/src/components/ui/PopupMenu.tsx`](../../components/ui/PopupMenu.tsx.md)
- [`frontend/src/constants/manage.ts`](../../constants/manage.ts.md)
- [`frontend/src/hooks/useAuth.ts`](../../hooks/useAuth.ts.md)
- [`frontend/src/hooks/useToast.ts`](../../hooks/useToast.ts.md)
- [`frontend/src/types/user.ts`](../../types/user.ts.md)
- [`frontend/src/utils/labels.ts`](../../utils/labels.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/pages/manage/ManageAccountsPage.tsx`](ManageAccountsPage.tsx.md)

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
import { activateUser, deleteUser, getUser, resetPassword, suspendUser, updateUser } from '../../api/users.api'
```

ดึงฟังก์ชันบัญชี: เปิดใช้งาน ลบ ดู รีเซ็ตรหัสผ่าน ระงับ แก้ไข

**บรรทัด 4**

```tsx
import { queryKeys } from '../../api/query-keys'
```

ดึงชื่อเรียกกลางของข้อมูล

**บรรทัด 5**

```tsx
import EmptyState from '../../components/common/EmptyState'
```

ดึงข้อความกลางกล่อง

**บรรทัด 6**

```tsx
import KvRow from '../../components/detail/KvRow'
```

ดึงแถวตาราง

**บรรทัด 7**

```tsx
import SectionHeader from '../../components/detail/SectionHeader'
```

ดึงหัวส่วน

**บรรทัด 8**

```tsx
import SlidePanel from '../../components/detail/SlidePanel'
```

ดึงกรอบแผงด้านขวา

**บรรทัด 9**

```tsx
import Button from '../../components/ui/Button'
```

ดึงปุ่ม

**บรรทัด 10**

```tsx
import ConfirmDialog from '../../components/ui/ConfirmDialog'
```

ดึงหน้าต่างยืนยัน

**บรรทัด 11**

```tsx
import Icon from '../../components/ui/Icon'
```

ดึงไอคอน

**บรรทัด 12**

```tsx
import MenuItem from '../../components/ui/MenuItem'
```

ดึงรายการเมนู

**บรรทัด 13**

```tsx
import Modal from '../../components/ui/Modal'
```

ดึงหน้าต่างกลางจอ

**บรรทัด 14**

```tsx
import PopupMenu from '../../components/ui/PopupMenu'
```

ดึงเมนูเด้ง

**บรรทัด 15**

```tsx
import { isAdminRole, MANAGE, ROLE_NAME } from '../../constants/manage'
```

ดึงตัวช่วยบทบาท ข้อมูลกลุ่ม และชื่อบทบาท

**บรรทัด 16**

```tsx
import { useAuth } from '../../hooks/useAuth'
```

ดึงทางลัดระบบล็อกอิน

**บรรทัด 17**

```tsx
import { toast } from '../../hooks/useToast'
```

ดึงฟังก์ชันข้อความแจ้งเตือนชั่วคราว

**บรรทัด 18**

```tsx
import type { ManageKind, Role, User } from '../../types/user'
```

ดึงนิยามกลุ่ม บทบาท และผู้ใช้

**บรรทัด 19**

```tsx
import { fullName } from '../../utils/labels'
```

ดึงตัวช่วยชื่อ-นามสกุล

**บรรทัด 21–25**

```tsx
type ManagePanelProps = {
  kind: ManageKind
  accountId: string
  onClose: () => void
}
```

รับค่า kind (กลุ่ม), accountId (บัญชีที่เปิด), onClose

**บรรทัด 27**

```tsx
type ProfileDraft = Pick<User, 'firstName' | 'lastName' | 'empId' | 'jobTitle' | 'company'>
```

ฉบับร่างข้อมูลส่วนตัว: ชื่อ นามสกุล รหัสพนักงาน ตำแหน่ง บริษัท

**บรรทัด 28**

```tsx
type AccountDraft = Pick<User, 'username' | 'role'>
```

ฉบับร่างข้อมูลบัญชี: Username และบทบาท

**บรรทัด 30**

```tsx
/** แผงจัดการบัญชี: แก้ไข / ระงับ / รีเซ็ตรหัสผ่าน / ลบ */
```

คอมเมนต์

**บรรทัด 31**

```tsx
export default function ManagePanel({ kind, accountId, onClose }: ManagePanelProps) {
```

ประกาศชิ้นส่วน ManagePanel

**บรรทัด 32**

```tsx
  const qc = useQueryClient()
```

หยิบตัวสั่งโหลดใหม่

**บรรทัด 33**

```tsx
  const { user: me } = useAuth()
```

หยิบผู้ใช้ที่ล็อกอินอยู่ (me)

**บรรทัด 34**

```tsx
  const [profile, setProfile] = useState<ProfileDraft | null>(null)
```

ฉบับร่างข้อมูลส่วนตัว (null = ไม่ได้แก้)

**บรรทัด 35**

```tsx
  const [acc, setAcc] = useState<AccountDraft | null>(null)
```

ฉบับร่างข้อมูลบัญชี (null = ไม่ได้แก้)

**บรรทัด 36**

```tsx
  const [moreAnchor, setMoreAnchor] = useState<HTMLElement | null>(null)
```

ตำแหน่งที่เปิดเมนู More

**บรรทัด 37**

```tsx
  const [pwOpen, setPwOpen] = useState(false)
```

หน้าต่างรีเซ็ตรหัสผ่านเปิดอยู่ไหม

**บรรทัด 38**

```tsx
  const [newPw, setNewPw] = useState('')
```

รหัสผ่านใหม่ที่พิมพ์

**บรรทัด 39**

```tsx
  const [confirmDelete, setConfirmDelete] = useState(false)
```

หน้าต่างยืนยันลบเปิดอยู่ไหม

**บรรทัด 41–44**

```tsx
  const { data: a, isLoading } = useQuery({
    queryKey: [...queryKeys.users, accountId],
    queryFn: () => getUser(accountId),
  })
```

โหลดข้อมูลบัญชี

**บรรทัด 45**

```tsx
  const isSelf = !!a && a.id === me?.id
```

เป็นบัญชีของตัวเองไหม (ใช้ห้ามระงับ/ลบ/เปลี่ยนบทบาทตัวเอง)

**บรรทัด 46**

```tsx
  const reload = () => qc.invalidateQueries({ queryKey: queryKeys.users })
```

ฟังก์ชันย่อ reload: สั่งโหลดข้อมูลบัญชีทั้งหมดใหม่ (ทั้งตารางและแผง)

**บรรทัด 48**

```tsx
  /** เรียก API แล้วแจ้ง error เป็น toast */
```

คอมเมนต์

**บรรทัด 49–55**

```tsx
  async function run(fn: () => Promise<void>) {
    try {
      await fn()
    } catch (e) {
      toast(e instanceof Error ? e.message : 'ทำรายการไม่สำเร็จ', 'err')
    }
  }
```

ฟังก์ชัน run: ทำงานที่ส่งมา ถ้าพลาดแสดงข้อความผิดพลาดเป็นสีแดง (ใช้ครอบทุกการเรียก API ในแผงนี้)

**บรรทัด 57**

```tsx
  /** บันทึกการแก้ไข */
```

คอมเมนต์

**บรรทัด 58**

```tsx
  async function handleSave(patch: Partial<User>, done: () => void) {
```

ฟังก์ชัน handleSave รับข้อมูลที่แก้ และสิ่งที่ทำเมื่อสำเร็จ

**บรรทัด 59–64**

```tsx
    await run(async () => {
      await updateUser(accountId, patch)
      done()
      reload()
      toast('บันทึกข้อมูลแล้ว')
    })
```

บันทึก → ปิดโหมดแก้ → โหลดใหม่ → แสดง "บันทึกข้อมูลแล้ว"

**บรรทัด 65**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 67**

```tsx
  /** ระงับ / เปิดใช้งาน */
```

คอมเมนต์

**บรรทัด 68**

```tsx
  async function handleToggleActive() {
```

ฟังก์ชัน handleToggleActive (ระงับ / เปิดใช้งาน)

**บรรทัด 69**

```tsx
    if (!a) return
```

ถ้ายังไม่มีข้อมูลบัญชี ไม่ต้องทำ

**บรรทัด 70–72**

```tsx
    await run(async () => {
      if (a.active) await suspendUser(a.id)
      else await activateUser(a.id)
```

ถ้าใช้งานอยู่ → ระงับ / ถ้าระงับอยู่ → เปิดใช้งาน

**บรรทัด 73–74**

```tsx
      reload()
      toast(a.active ? 'ระงับบัญชีแล้ว' : 'เปิดใช้งานบัญชีแล้ว')
```

โหลดใหม่ และแสดงข้อความตามสิ่งที่ทำ

**บรรทัด 75–76**

```tsx
    })
  }
```

ปิด

**บรรทัด 78**

```tsx
  /** รีเซ็ตรหัสผ่าน */
```

คอมเมนต์

**บรรทัด 79**

```tsx
  async function handleResetPassword() {
```

ฟังก์ชัน handleResetPassword

**บรรทัด 80**

```tsx
    if (newPw.length < 6) return toast('รหัสผ่านอย่างน้อย 6 ตัวอักษร', 'err')
```

ถ้ารหัสใหม่สั้นกว่า 6 ตัว แจ้งแล้วหยุด

**บรรทัด 81–86**

```tsx
    await run(async () => {
      await resetPassword(accountId, newPw)
      setPwOpen(false)
      setNewPw('')
      toast('รีเซ็ตรหัสผ่านแล้ว')
    })
```

ตั้งรหัสใหม่ → ปิดหน้าต่าง → ล้างช่องรหัส → แสดง "รีเซ็ตรหัสผ่านแล้ว"

**บรรทัด 87**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 89**

```tsx
  /** ลบบัญชี */
```

คอมเมนต์

**บรรทัด 90**

```tsx
  async function handleDelete() {
```

ฟังก์ชัน handleDelete (เรียกเมื่อกดยืนยันลบ)

**บรรทัด 91**

```tsx
    setConfirmDelete(false)
```

ปิดหน้าต่างยืนยัน

**บรรทัด 92–97**

```tsx
    await run(async () => {
      await deleteUser(accountId)
      reload()
      toast('ลบบัญชีแล้ว')
      onClose()
    })
```

ลบบัญชี → โหลดใหม่ → แสดง "ลบบัญชีแล้ว" → ปิดแผง

**บรรทัด 98**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 100**

```tsx
  const roleTxt = a ? ROLE_NAME[a.role] : ''
```

ชื่อบทบาทของบัญชีนี้สำหรับแสดง

**บรรทัด 101–103**

```tsx
  const input = <T extends object>(draft: T, setDraft: (v: T) => void, key: keyof T) => (
    <input className="in" value={String(draft[key] ?? '')} onChange={(e) => setDraft({ ...draft, [key]: e.target.value })} />
  )
```

ฟังก์ชันย่อ input: สร้างช่องกรอกที่ผูกกับช่องหนึ่งในฉบับร่าง (ใช้ได้กับทั้งสองฉบับร่าง)

**บรรทัด 105**

```tsx
  const head = a && (
```

เตรียมหัวแผง (เมื่อมีข้อมูลบัญชี)

**บรรทัด 106**

```tsx
    <>
```

กลุ่มเปล่า

**บรรทัด 107–111**

```tsx
      <div className="p-date">
        <span>
          {fullName(a)} ({a.username})
        </span>
      </div>
```

ชื่อ-นามสกุล (username)

**บรรทัด 112**

```tsx
      <div className="p-spacer" />
```

ช่องว่างยืดได้

**บรรทัด 113–118**

```tsx
      <div className="split">
        <span className="split-l">More</span>
        <button className="split-r" type="button" aria-label="More actions" onClick={(e) => setMoreAnchor(moreAnchor ? null : e.currentTarget.parentElement)}>
          <Icon name="chevron" size={16} />
        </button>
      </div>
```

ปุ่ม More แบบสองส่วน — กดลูกศรเปิด/ปิดเมนู

**บรรทัด 119**

```tsx
      <PopupMenu anchor={moreAnchor} onClose={() => setMoreAnchor(null)}>
```

เมนูเด้ง

**บรรทัด 120**

```tsx
        <MenuItem label="Reset password" onClick={() => setPwOpen(true)} />
```

รายการ Reset password — เปิดหน้าต่างรีเซ็ต

**บรรทัด 121**

```tsx
        <MenuItem label={a.active ? 'Disable account' : 'Enable account'} disabled={isSelf} onClick={handleToggleActive} />
```

รายการ Disable/Enable account (ข้อความตามสถานะ) — กดกับบัญชีตัวเองไม่ได้

**บรรทัด 122**

```tsx
        <MenuItem label="Delete account" danger disabled={isSelf} onClick={() => setConfirmDelete(true)} />
```

รายการ Delete account (สีแดง) — กดกับบัญชีตัวเองไม่ได้ กดแล้วเปิดหน้าต่างยืนยัน

**บรรทัด 123–125**

```tsx
      </PopupMenu>
    </>
  )
```

ปิดเมนู ปิดกลุ่ม และปิดหัวแผง

**บรรทัด 127**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 128**

```tsx
    <SlidePanel open onClose={onClose} head={head}>
```

กรอบแผงด้านขวา พร้อมหัวแผง

**บรรทัด 129–130**

```tsx
      {isLoading ? (
        <EmptyState message="กำลังโหลด..." />
```

กำลังโหลด → "กำลังโหลด..."

**บรรทัด 131–132**

```tsx
      ) : !a ? (
        <EmptyState message="ไม่พบข้อมูลบัญชี" />
```

ไม่พบ → "ไม่พบข้อมูลบัญชี"

**บรรทัด 133–134**

```tsx
      ) : (
        <>
```

มีข้อมูล แสดงเนื้อหา

**บรรทัด 135–137**

```tsx
          <div className="p-devname">
            {MANAGE[kind].singular} account · ID {a.id}
          </div>
```

บรรทัดชนิดบัญชีและรหัส เช่น "Admin account · ID A002"

**บรรทัด 139**

```tsx
          <section className="sec">
```

ส่วน Profile

**บรรทัด 140–150**

```tsx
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
```

หัวส่วน "Profile" — แก้ได้เสมอ / กด Edit สร้างฉบับร่างจากข้อมูลจริง / กด Save ตรวจว่ามีชื่อแล้วบันทึก

**บรรทัด 151–152**

```tsx
            <table className="kv">
              <tbody>
```

ตารางและเนื้อตาราง

**บรรทัด 153–160**

```tsx
                {profile ? (
                  <>
                    <KvRow label="First name">{input(profile, setProfile, 'firstName')}</KvRow>
                    <KvRow label="Last name">{input(profile, setProfile, 'lastName')}</KvRow>
                    <KvRow label="Employee ID">{input(profile, setProfile, 'empId')}</KvRow>
                    <KvRow label="Job title">{input(profile, setProfile, 'jobTitle')}</KvRow>
                    <KvRow label="Company">{input(profile, setProfile, 'company')}</KvRow>
                  </>
```

กำลังแก้: ช่องกรอก 5 ช่อง

**บรรทัด 161–168**

```tsx
                ) : (
                  <>
                    <KvRow label="First name">{a.firstName}</KvRow>
                    <KvRow label="Last name">{a.lastName}</KvRow>
                    <KvRow label="Employee ID">{a.empId}</KvRow>
                    <KvRow label="Job title">{a.jobTitle}</KvRow>
                    <KvRow label="Company">{a.company}</KvRow>
                  </>
```

ไม่ได้แก้: ค่า 5 ช่องแบบอ่าน

**บรรทัด 169–172**

```tsx
                )}
              </tbody>
            </table>
          </section>
```

ปิดเงื่อนไข ตาราง และส่วน

**บรรทัด 174**

```tsx
          <section className="sec">
```

ส่วน Account

**บรรทัด 175–182**

```tsx
            <SectionHeader
              title="Account"
              editable
              editing={!!acc}
              onEdit={() => setAcc({ username: a.username, role: a.role })}
              onCancel={() => setAcc(null)}
              onSave={() => acc && handleSave({ ...acc, username: acc.username.trim() }, () => setAcc(null))}
            />
```

หัวส่วน "Account" — กด Edit สร้างฉบับร่าง Username + บทบาท / กด Save บันทึก (ตัดช่องว่างใน Username)

**บรรทัด 183–184**

```tsx
            <table className="kv">
              <tbody>
```

ตารางและเนื้อตาราง

**บรรทัด 185–187**

```tsx
                {acc ? (
                  <>
                    <KvRow label="Username">{input(acc, setAcc, 'username')}</KvRow>
```

กำลังแก้: ช่อง Username

**บรรทัด 188–194**

```tsx
                    {isAdminRole(a.role) ? (
                      <KvRow label="Role">
                        <select className="in" disabled={isSelf} value={acc.role} onChange={(e) => setAcc({ ...acc, role: e.target.value as Role })}>
                          <option value="SUPER_ADMIN">Super Admin — จัดการบัญชี Admin ได้</option>
                          <option value="ADMIN">Admin — จัดการบัญชี Admin ไม่ได้</option>
                        </select>
                      </KvRow>
```

ถ้าบัญชีอยู่กลุ่ม Admin: ช่องเลือกบทบาท Super Admin / Admin (เปลี่ยนบทบาทตัวเองไม่ได้)

**บรรทัด 195–197**

```tsx
                    ) : (
                      <KvRow label="Role">{roleTxt}</KvRow>
                    )}
```

ไม่ใช่กลุ่ม Admin: แสดงบทบาทเฉย ๆ (เปลี่ยนไม่ได้)

**บรรทัด 198**

```tsx
                  </>
```

ปิดกลุ่มโหมดแก้

**บรรทัด 199–203**

```tsx
                ) : (
                  <>
                    <KvRow label="Username">{a.username}</KvRow>
                    <KvRow label="Role">{roleTxt}</KvRow>
                  </>
```

ไม่ได้แก้: Username และบทบาทแบบอ่าน

**บรรทัด 204–207**

```tsx
                )}
              </tbody>
            </table>
          </section>
```

ปิดเงื่อนไข ตาราง และส่วน

**บรรทัด 209–221**

```tsx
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
```

หน้าต่างรีเซ็ตรหัสผ่าน: หัวเรื่อง "Reset password — username" ปุ่ม Cancel และ Reset

**บรรทัด 222–225**

```tsx
            <label className="fld">
              New password
              <input className="in" type="text" autoComplete="off" placeholder="รหัสผ่านใหม่ (อย่างน้อย 6 ตัวอักษร)" value={newPw} onChange={(e) => setNewPw(e.target.value)} />
            </label>
```

ช่องพิมพ์รหัสผ่านใหม่ (แสดงเป็นตัวอักษร ให้ Admin เห็นสิ่งที่พิมพ์)

**บรรทัด 226**

```tsx
          </Modal>
```

ปิดหน้าต่าง

**บรรทัด 227–234**

```tsx
          <ConfirmDialog
            open={confirmDelete}
            message={`ลบบัญชี "${fullName(a)}" (${a.username}) ถาวร?`}
            okLabel="Delete"
            danger
            onConfirm={handleDelete}
            onCancel={() => setConfirmDelete(false)}
          />
```

หน้าต่างยืนยันลบ: "ลบบัญชี "ชื่อ" (username) ถาวร?" ปุ่ม Delete สีแดง

**บรรทัด 235–239**

```tsx
        </>
      )}
    </SlidePanel>
  )
}
```

ปิดกลุ่ม ปิดเงื่อนไข ปิดแผง ปิดการส่งคืน และปิดชิ้นส่วน
