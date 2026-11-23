# `frontend/src/pages/manage/ManagePanel.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/pages/manage/ManagePanel.tsx`](../../../../../../../frontend/src/pages/manage/ManagePanel.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

แผงจัดการบัญชี 1 คน (ด้านขวา): ดู/แก้ข้อมูลส่วนตัว, แก้ Username และบทบาท (เฉพาะกลุ่ม Admin),
และเมนู More: รีเซ็ตรหัสผ่าน / ระงับหรือเปิดใช้งาน / ลบบัญชี (ทำกับบัญชีตัวเองไม่ได้)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (26 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 27**

```tsx
import { useState } from 'react'
```

ดึง useState

**บรรทัด 28**

```tsx
import { useQuery, useQueryClient } from '@tanstack/react-query'
```

ดึงตัวโหลดข้อมูลและตัวสั่งโหลดใหม่

**บรรทัด 29**

```tsx
import { activateUser, deleteUser, getUser, resetPassword, suspendUser, updateUser } from '../../api/users.api'
```

ดึงฟังก์ชันบัญชี: เปิดใช้งาน ลบ ดู รีเซ็ตรหัสผ่าน ระงับ แก้ไข

**บรรทัด 30**

```tsx
import { queryKeys } from '../../api/query-keys'
```

ดึงชื่อเรียกกลางของข้อมูล

**บรรทัด 31**

```tsx
import EmptyState from '../../components/common/EmptyState'
```

ดึงข้อความกลางกล่อง

**บรรทัด 32**

```tsx
import KvRow from '../../components/detail/KvRow'
```

ดึงแถวตาราง

**บรรทัด 33**

```tsx
import SectionHeader from '../../components/detail/SectionHeader'
```

ดึงหัวส่วน

**บรรทัด 34**

```tsx
import SlidePanel from '../../components/detail/SlidePanel'
```

ดึงกรอบแผงด้านขวา

**บรรทัด 35**

```tsx
import Button from '../../components/ui/Button'
```

ดึงปุ่ม

**บรรทัด 36**

```tsx
import ConfirmDialog from '../../components/ui/ConfirmDialog'
```

ดึงหน้าต่างยืนยัน

**บรรทัด 37**

```tsx
import Icon from '../../components/ui/Icon'
```

ดึงไอคอน

**บรรทัด 38**

```tsx
import MenuItem from '../../components/ui/MenuItem'
```

ดึงรายการเมนู

**บรรทัด 39**

```tsx
import Modal from '../../components/ui/Modal'
```

ดึงหน้าต่างกลางจอ

**บรรทัด 40**

```tsx
import PopupMenu from '../../components/ui/PopupMenu'
```

ดึงเมนูเด้ง

**บรรทัด 41**

```tsx
import { isAdminRole, MANAGE, ROLE_NAME } from '../../constants/manage'
```

ดึงตัวช่วยบทบาท ข้อมูลกลุ่ม และชื่อบทบาท

**บรรทัด 42**

```tsx
import { useAuth } from '../../hooks/useAuth'
```

ดึงทางลัดระบบล็อกอิน

**บรรทัด 43**

```tsx
import { toast } from '../../hooks/useToast'
```

ดึงฟังก์ชันข้อความแจ้งเตือนชั่วคราว

**บรรทัด 44**

```tsx
import type { ManageKind, Role, User } from '../../types/user'
```

ดึงนิยามกลุ่ม บทบาท และผู้ใช้

**บรรทัด 45**

```tsx
import { fullName } from '../../utils/labels'
```

ดึงตัวช่วยชื่อ-นามสกุล

**บรรทัด 47–51**

```tsx
type ManagePanelProps = {
  kind: ManageKind
  accountId: string
  onClose: () => void
}
```

รับค่า kind (กลุ่ม), accountId (บัญชีที่เปิด), onClose

**บรรทัด 53**

```tsx
type ProfileDraft = Pick<User, 'firstName' | 'lastName' | 'empId' | 'jobTitle' | 'company'>
```

ฉบับร่างข้อมูลส่วนตัว: ชื่อ นามสกุล รหัสพนักงาน ตำแหน่ง บริษัท

**บรรทัด 54**

```tsx
type AccountDraft = Pick<User, 'username' | 'role'>
```

ฉบับร่างข้อมูลบัญชี: Username และบทบาท

**บรรทัด 56**

```tsx
/** แผงจัดการบัญชี: แก้ไข / ระงับ / รีเซ็ตรหัสผ่าน / ลบ */
```

คอมเมนต์

**บรรทัด 57**

```tsx
export default function ManagePanel({ kind, accountId, onClose }: ManagePanelProps) {
```

ประกาศชิ้นส่วน ManagePanel

**บรรทัด 58**

```tsx
  const qc = useQueryClient()
```

หยิบตัวสั่งโหลดใหม่

**บรรทัด 59**

```tsx
  const { user: me } = useAuth()
```

หยิบผู้ใช้ที่ล็อกอินอยู่ (me)

**บรรทัด 60**

```tsx
  const [profile, setProfile] = useState<ProfileDraft | null>(null)
```

ฉบับร่างข้อมูลส่วนตัว (null = ไม่ได้แก้)

**บรรทัด 61**

```tsx
  const [acc, setAcc] = useState<AccountDraft | null>(null)
```

ฉบับร่างข้อมูลบัญชี (null = ไม่ได้แก้)

**บรรทัด 62**

```tsx
  const [moreAnchor, setMoreAnchor] = useState<HTMLElement | null>(null)
```

ตำแหน่งที่เปิดเมนู More

**บรรทัด 63**

```tsx
  const [pwOpen, setPwOpen] = useState(false)
```

หน้าต่างรีเซ็ตรหัสผ่านเปิดอยู่ไหม

**บรรทัด 64**

```tsx
  const [newPw, setNewPw] = useState('')
```

รหัสผ่านใหม่ที่พิมพ์

**บรรทัด 65**

```tsx
  const [confirmDelete, setConfirmDelete] = useState(false)
```

หน้าต่างยืนยันลบเปิดอยู่ไหม

**บรรทัด 67–70**

```tsx
  const { data: a, isLoading } = useQuery({
    queryKey: [...queryKeys.users, accountId],
    queryFn: () => getUser(accountId),
  })
```

โหลดข้อมูลบัญชี

**บรรทัด 71**

```tsx
  const isSelf = !!a && a.id === me?.id
```

เป็นบัญชีของตัวเองไหม (ใช้ห้ามระงับ/ลบ/เปลี่ยนบทบาทตัวเอง)

**บรรทัด 72**

```tsx
  const reload = () => qc.invalidateQueries({ queryKey: queryKeys.users })
```

ฟังก์ชันย่อ reload: สั่งโหลดข้อมูลบัญชีทั้งหมดใหม่ (ทั้งตารางและแผง)

**บรรทัด 74**

```tsx
  /** เรียก API แล้วแจ้ง error เป็น toast */
```

คอมเมนต์

**บรรทัด 75–81**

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

**บรรทัด 83**

```tsx
  /** บันทึกการแก้ไข */
```

คอมเมนต์

**บรรทัด 84**

```tsx
  async function handleSave(patch: Partial<User>, done: () => void) {
```

ฟังก์ชัน handleSave รับข้อมูลที่แก้ และสิ่งที่ทำเมื่อสำเร็จ

**บรรทัด 85–90**

```tsx
    await run(async () => {
      await updateUser(accountId, patch)
      done()
      reload()
      toast('บันทึกข้อมูลแล้ว')
    })
```

บันทึก → ปิดโหมดแก้ → โหลดใหม่ → แสดง "บันทึกข้อมูลแล้ว"

**บรรทัด 91**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 93**

```tsx
  /** ระงับ / เปิดใช้งาน */
```

คอมเมนต์

**บรรทัด 94**

```tsx
  async function handleToggleActive() {
```

ฟังก์ชัน handleToggleActive (ระงับ / เปิดใช้งาน)

**บรรทัด 95**

```tsx
    if (!a) return
```

ถ้ายังไม่มีข้อมูลบัญชี ไม่ต้องทำ

**บรรทัด 96–98**

```tsx
    await run(async () => {
      if (a.active) await suspendUser(a.id)
      else await activateUser(a.id)
```

ถ้าใช้งานอยู่ → ระงับ / ถ้าระงับอยู่ → เปิดใช้งาน

**บรรทัด 99–100**

```tsx
      reload()
      toast(a.active ? 'ระงับบัญชีแล้ว' : 'เปิดใช้งานบัญชีแล้ว')
```

โหลดใหม่ และแสดงข้อความตามสิ่งที่ทำ

**บรรทัด 101–102**

```tsx
    })
  }
```

ปิด

**บรรทัด 104**

```tsx
  /** รีเซ็ตรหัสผ่าน */
```

คอมเมนต์

**บรรทัด 105**

```tsx
  async function handleResetPassword() {
```

ฟังก์ชัน handleResetPassword

**บรรทัด 106**

```tsx
    if (newPw.length < 6) return toast('รหัสผ่านอย่างน้อย 6 ตัวอักษร', 'err')
```

ถ้ารหัสใหม่สั้นกว่า 6 ตัว แจ้งแล้วหยุด

**บรรทัด 107–112**

```tsx
    await run(async () => {
      await resetPassword(accountId, newPw)
      setPwOpen(false)
      setNewPw('')
      toast('รีเซ็ตรหัสผ่านแล้ว')
    })
```

ตั้งรหัสใหม่ → ปิดหน้าต่าง → ล้างช่องรหัส → แสดง "รีเซ็ตรหัสผ่านแล้ว"

**บรรทัด 113**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 115**

```tsx
  /** ลบบัญชี */
```

คอมเมนต์

**บรรทัด 116**

```tsx
  async function handleDelete() {
```

ฟังก์ชัน handleDelete (เรียกเมื่อกดยืนยันลบ)

**บรรทัด 117**

```tsx
    setConfirmDelete(false)
```

ปิดหน้าต่างยืนยัน

**บรรทัด 118–123**

```tsx
    await run(async () => {
      await deleteUser(accountId)
      reload()
      toast('ลบบัญชีแล้ว')
      onClose()
    })
```

ลบบัญชี → โหลดใหม่ → แสดง "ลบบัญชีแล้ว" → ปิดแผง

**บรรทัด 124**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 126**

```tsx
  const roleTxt = a ? ROLE_NAME[a.role] : ''
```

ชื่อบทบาทของบัญชีนี้สำหรับแสดง

**บรรทัด 127–129**

```tsx
  const input = <T extends object>(draft: T, setDraft: (v: T) => void, key: keyof T) => (
    <input className="in" value={String(draft[key] ?? '')} onChange={(e) => setDraft({ ...draft, [key]: e.target.value })} />
  )
```

ฟังก์ชันย่อ input: สร้างช่องกรอกที่ผูกกับช่องหนึ่งในฉบับร่าง (ใช้ได้กับทั้งสองฉบับร่าง)

**บรรทัด 131**

```tsx
  const head = a && (
```

เตรียมหัวแผง (เมื่อมีข้อมูลบัญชี)

**บรรทัด 132**

```tsx
    <>
```

กลุ่มเปล่า

**บรรทัด 133–137**

```tsx
      <div className="p-date">
        <span>
          {fullName(a)} ({a.username})
        </span>
      </div>
```

ชื่อ-นามสกุล (username)

**บรรทัด 138**

```tsx
      <div className="p-spacer" />
```

ช่องว่างยืดได้

**บรรทัด 139–144**

```tsx
      <div className="split">
        <span className="split-l">More</span>
        <button className="split-r" type="button" aria-label="More actions" onClick={(e) => setMoreAnchor(moreAnchor ? null : e.currentTarget.parentElement)}>
          <Icon name="chevron" size={16} />
        </button>
      </div>
```

ปุ่ม More แบบสองส่วน — กดลูกศรเปิด/ปิดเมนู

**บรรทัด 145**

```tsx
      <PopupMenu anchor={moreAnchor} onClose={() => setMoreAnchor(null)}>
```

เมนูเด้ง

**บรรทัด 146**

```tsx
        <MenuItem label="Reset password" onClick={() => setPwOpen(true)} />
```

รายการ Reset password — เปิดหน้าต่างรีเซ็ต

**บรรทัด 147**

```tsx
        <MenuItem label={a.active ? 'Disable account' : 'Enable account'} disabled={isSelf} onClick={handleToggleActive} />
```

รายการ Disable/Enable account (ข้อความตามสถานะ) — กดกับบัญชีตัวเองไม่ได้

**บรรทัด 148**

```tsx
        <MenuItem label="Delete account" danger disabled={isSelf} onClick={() => setConfirmDelete(true)} />
```

รายการ Delete account (สีแดง) — กดกับบัญชีตัวเองไม่ได้ กดแล้วเปิดหน้าต่างยืนยัน

**บรรทัด 149–151**

```tsx
      </PopupMenu>
    </>
  )
```

ปิดเมนู ปิดกลุ่ม และปิดหัวแผง

**บรรทัด 153**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 154**

```tsx
    <SlidePanel open onClose={onClose} head={head}>
```

กรอบแผงด้านขวา พร้อมหัวแผง

**บรรทัด 155–156**

```tsx
      {isLoading ? (
        <EmptyState message="กำลังโหลด..." />
```

กำลังโหลด → "กำลังโหลด..."

**บรรทัด 157–158**

```tsx
      ) : !a ? (
        <EmptyState message="ไม่พบข้อมูลบัญชี" />
```

ไม่พบ → "ไม่พบข้อมูลบัญชี"

**บรรทัด 159–160**

```tsx
      ) : (
        <>
```

มีข้อมูล แสดงเนื้อหา

**บรรทัด 161–163**

```tsx
          <div className="p-devname">
            {MANAGE[kind].singular} account · ID {a.id}
          </div>
```

บรรทัดชนิดบัญชีและรหัส เช่น "Admin account · ID A002"

**บรรทัด 165**

```tsx
          <section className="sec">
```

ส่วน Profile

**บรรทัด 166–176**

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

**บรรทัด 177–178**

```tsx
            <table className="kv">
              <tbody>
```

ตารางและเนื้อตาราง

**บรรทัด 179–186**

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

**บรรทัด 187–194**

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

**บรรทัด 195–198**

```tsx
                )}
              </tbody>
            </table>
          </section>
```

ปิดเงื่อนไข ตาราง และส่วน

**บรรทัด 200**

```tsx
          <section className="sec">
```

ส่วน Account

**บรรทัด 201–208**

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

**บรรทัด 209–210**

```tsx
            <table className="kv">
              <tbody>
```

ตารางและเนื้อตาราง

**บรรทัด 211–213**

```tsx
                {acc ? (
                  <>
                    <KvRow label="Username">{input(acc, setAcc, 'username')}</KvRow>
```

กำลังแก้: ช่อง Username

**บรรทัด 214–220**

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

**บรรทัด 221–223**

```tsx
                    ) : (
                      <KvRow label="Role">{roleTxt}</KvRow>
                    )}
```

ไม่ใช่กลุ่ม Admin: แสดงบทบาทเฉย ๆ (เปลี่ยนไม่ได้)

**บรรทัด 224**

```tsx
                  </>
```

ปิดกลุ่มโหมดแก้

**บรรทัด 225–229**

```tsx
                ) : (
                  <>
                    <KvRow label="Username">{a.username}</KvRow>
                    <KvRow label="Role">{roleTxt}</KvRow>
                  </>
```

ไม่ได้แก้: Username และบทบาทแบบอ่าน

**บรรทัด 230–233**

```tsx
                )}
              </tbody>
            </table>
          </section>
```

ปิดเงื่อนไข ตาราง และส่วน

**บรรทัด 235–247**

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

**บรรทัด 248–251**

```tsx
            <label className="fld">
              New password
              <input className="in" type="text" autoComplete="off" placeholder="รหัสผ่านใหม่ (อย่างน้อย 6 ตัวอักษร)" value={newPw} onChange={(e) => setNewPw(e.target.value)} />
            </label>
```

ช่องพิมพ์รหัสผ่านใหม่ (แสดงเป็นตัวอักษร ให้ Admin เห็นสิ่งที่พิมพ์)

**บรรทัด 252**

```tsx
          </Modal>
```

ปิดหน้าต่าง

**บรรทัด 253–260**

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

**บรรทัด 261–265**

```tsx
        </>
      )}
    </SlidePanel>
  )
}
```

ปิดกลุ่ม ปิดเงื่อนไข ปิดแผง ปิดการส่งคืน และปิดชิ้นส่วน
