# `frontend/src/pages/manage/AccountForm.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/manage/`](README.md) · ไฟล์จริง: [`frontend/src/pages/manage/AccountForm.tsx`](../../../../../../frontend/src/pages/manage/AccountForm.tsx)

## ไฟล์นี้ทำอะไร

ฟอร์มเพิ่มบัญชีใหม่ (แผงด้านขวา): ชื่อ นามสกุล รหัสพนักงาน ตำแหน่ง บริษัท Username Password
ถ้าเป็นกลุ่ม Admin มีช่องเลือกบทบาท Admin / Super Admin เพิ่ม — กลุ่มอื่นได้บทบาทตามกลุ่มอัตโนมัติ

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/api/users.api.ts`](../../api/users.api.ts.md)
- [`frontend/src/components/detail/SlidePanel.tsx`](../../components/detail/SlidePanel.tsx.md)
- [`frontend/src/components/ui/Button.tsx`](../../components/ui/Button.tsx.md)
- [`frontend/src/constants/manage.ts`](../../constants/manage.ts.md)
- [`frontend/src/hooks/useToast.ts`](../../hooks/useToast.ts.md)
- [`frontend/src/types/user.ts`](../../types/user.ts.md)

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
import { createUser, type UserInput } from '../../api/users.api'
```

ดึงฟังก์ชันเพิ่มบัญชี และนิยามข้อมูลตอนเพิ่ม

**บรรทัด 3**

```tsx
import SlidePanel from '../../components/detail/SlidePanel'
```

ดึงกรอบแผงด้านขวา

**บรรทัด 4**

```tsx
import Button from '../../components/ui/Button'
```

ดึงปุ่ม

**บรรทัด 5**

```tsx
import { toast } from '../../hooks/useToast'
```

ดึงฟังก์ชันข้อความแจ้งเตือนชั่วคราว

**บรรทัด 6**

```tsx
import { MANAGE } from '../../constants/manage'
```

ดึงข้อมูลกลุ่มหน้าจัดการ

**บรรทัด 7**

```tsx
import type { ManageKind, Role } from '../../types/user'
```

ดึงนิยามกลุ่มและบทบาท

**บรรทัด 9–14**

```tsx
type AccountFormProps = {
  kind: ManageKind
  /** เพิ่มสำเร็จ (id ของบัญชีใหม่) */
  onDone: (newId: string | null) => void
  onClose: () => void
}
```

รับค่า kind (กลุ่ม), onDone (เพิ่มสำเร็จ ได้รหัสบัญชีใหม่), onClose

**บรรทัด 16**

```tsx
const empty = () => ({ firstName: '', lastName: '', empId: '', jobTitle: '', company: '', username: '', password: '', role: '' as Role | '' })
```

ฟังก์ชัน empty: ค่าเริ่มต้นของฟอร์ม (ทุกช่องว่าง บทบาทยังไม่เลือก)

**บรรทัด 18**

```tsx
/** ฟอร์มเพิ่มบัญชี (ชื่อ, รหัสพนักงาน, ตำแหน่ง, บริษัท, Username, Password, บทบาท Admin / Super Admin) */
```

คอมเมนต์

**บรรทัด 19**

```tsx
export default function AccountForm({ kind, onDone, onClose }: AccountFormProps) {
```

ประกาศชิ้นส่วน AccountForm

**บรรทัด 20**

```tsx
  const [f, setF] = useState(empty)
```

ค่าในฟอร์ม

**บรรทัด 21**

```tsx
  const set = (patch: Partial<ReturnType<typeof empty>>) => setF((p) => ({ ...p, ...patch }))
```

ฟังก์ชันย่อ set: แก้บางช่อง

**บรรทัด 23**

```tsx
  /** บันทึก */
```

คอมเมนต์

**บรรทัด 24**

```tsx
  async function handleSubmit(e?: React.FormEvent) {
```

ฟังก์ชัน handleSubmit (กด Apply)

**บรรทัด 25**

```tsx
    e?.preventDefault()
```

ห้ามเบราว์เซอร์โหลดหน้าใหม่

**บรรทัด 26–28**

```tsx
    if (!f.firstName.trim() || !f.lastName.trim() || !f.username.trim() || !f.password) {
      return toast('กรุณากรอกช่องที่มีเครื่องหมาย * ให้ครบ', 'err')
    }
```

ถ้าช่องบังคับ (ชื่อ นามสกุล Username Password) ว่าง แสดงข้อความสีแดงแล้วหยุด

**บรรทัด 29**

```tsx
    if (f.password.length < 6) return toast('Password อย่างน้อย 6 ตัวอักษร', 'err')
```

ถ้ารหัสผ่านสั้นกว่า 6 ตัว แจ้งแล้วหยุด

**บรรทัด 30**

```tsx
    const data: UserInput = {
```

เริ่มเตรียมข้อมูลที่จะส่ง

**บรรทัด 31**

```tsx
      // กลุ่ม admin เลือกได้ว่าเป็น Admin หรือ Super Admin (ค่าเริ่มต้น Admin)
```

คอมเมนต์

**บรรทัด 32**

```tsx
      role: f.role || (kind === 'admin' ? 'ADMIN' : MANAGE[kind].roles[0]),
```

บทบาท: ใช้ที่เลือกไว้ ถ้าไม่ได้เลือก กลุ่ม admin ใช้ ADMIN กลุ่มอื่นใช้บทบาทเดียวของกลุ่ม

**บรรทัด 33–39**

```tsx
      firstName: f.firstName.trim(),
      lastName: f.lastName.trim(),
      empId: f.empId.trim(),
      jobTitle: f.jobTitle.trim(),
      company: f.company.trim(),
      username: f.username.trim(),
      password: f.password,
```

ข้อมูลอื่น ๆ (ตัดช่องว่างหัวท้าย ยกเว้นรหัสผ่าน)

**บรรทัด 40**

```tsx
    }
```

ปิดข้อมูล

**บรรทัด 41**

```tsx
    try {
```

เริ่มลองทำ

**บรรทัด 42**

```tsx
      const id = await createUser(data)
```

ส่งเพิ่มบัญชี รอรหัสบัญชีใหม่

**บรรทัด 43**

```tsx
      toast('เพิ่มบัญชีแล้ว')
```

แสดง "เพิ่มบัญชีแล้ว"

**บรรทัด 44**

```tsx
      onDone(id)
```

ส่งรหัสบัญชีใหม่ออกไป

**บรรทัด 45–47**

```tsx
    } catch (e) {
      toast(e instanceof Error ? e.message : 'ทำรายการไม่สำเร็จ', 'err')
    }
```

ถ้าพลาด (เช่น Username ซ้ำ) แสดงข้อความผิดพลาด

**บรรทัด 48**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 50–54**

```tsx
  const req = (t: string) => (
    <span>
      {t} <b className="req">*</b>
    </span>
  )
```

ฟังก์ชันย่อ req: ป้ายชื่อพร้อมดอกจันสีแดง

**บรรทัด 55–62**

```tsx
  const text = (label: React.ReactNode, key: Exclude<keyof ReturnType<typeof empty>, 'role'>, extra?: React.InputHTMLAttributes<HTMLInputElement>) => (
    <>
      <label className="f-label">{label}</label>
      <div className="f-ctl">
        <input className="in gray" value={f[key]} onChange={(e) => set({ [key]: e.target.value })} {...extra} />
      </div>
    </>
  )
```

ฟังก์ชันย่อ text: สร้างช่องกรอกข้อความพร้อมป้ายชื่อ ผูกกับช่องในฟอร์ม (ใส่ค่าตั้งเพิ่มได้ เช่น ปิดการเติมอัตโนมัติ)

**บรรทัด 64**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 65**

```tsx
    <SlidePanel open onClose={onClose}>
```

กรอบแผงด้านขวา

**บรรทัด 66**

```tsx
      <form className="form-grid" onSubmit={handleSubmit}>
```

ฟอร์ม

**บรรทัด 67–73**

```tsx
        {text(req('First name'), 'firstName')}
        {text(req('Last name'), 'lastName')}
        {text('Employee ID', 'empId')}
        {text('Job title', 'jobTitle')}
        {text('Company', 'company')}
        {text(req('Username'), 'username', { autoComplete: 'off' })}
        {text(req('Password'), 'password', { autoComplete: 'off', placeholder: 'อย่างน้อย 6 ตัวอักษร' })}
```

ช่องกรอก 7 ช่อง (มีดอกจันคือบังคับ) — ช่อง Username และ Password ปิดการเติมอัตโนมัติของเบราว์เซอร์

**บรรทัด 74–84**

```tsx
        {kind === 'admin' && (
          <>
            <label className="f-label">{req('Role')}</label>
            <div className="f-ctl">
              <select className="in gray" value={f.role || 'ADMIN'} onChange={(e) => set({ role: e.target.value as Role })}>
                <option value="ADMIN">Admin — จัดการบัญชี Admin ไม่ได้</option>
                <option value="SUPER_ADMIN">Super Admin — จัดการบัญชี Admin ได้</option>
              </select>
            </div>
          </>
        )}
```

ถ้าเป็นกลุ่ม Admin: ช่องเลือกบทบาท (Admin เป็นค่าเริ่มต้น / Super Admin)

**บรรทัด 85–92**

```tsx
        <div className="f-actions">
          <Button icon="reset" onClick={() => setF(empty())}>
            Reset
          </Button>
          <Button icon="check" type="submit">
            Apply
          </Button>
        </div>
```

ปุ่ม Reset (ล้างฟอร์ม) และ Apply (ส่งฟอร์ม)

**บรรทัด 93–96**

```tsx
      </form>
    </SlidePanel>
  )
}
```

ปิดฟอร์ม ปิดแผง ปิดการส่งคืน และปิดชิ้นส่วน
