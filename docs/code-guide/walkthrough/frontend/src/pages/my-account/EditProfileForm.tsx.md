# `frontend/src/pages/my-account/EditProfileForm.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/pages/my-account/EditProfileForm.tsx`](../../../../../../../frontend/src/pages/my-account/EditProfileForm.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ฟอร์มแก้ข้อมูลส่วนตัว (ชื่อ นามสกุล รหัสพนักงาน ตำแหน่ง) และเปลี่ยนรูปโปรไฟล์ (กดที่รูป)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (19 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 20**

```tsx
import { useRef, useState } from 'react'
```

ดึง useRef (ตัวชี้ช่องเลือกไฟล์) และ useState

**บรรทัด 21**

```tsx
import { updateProfile, uploadAvatar } from '../../api/profile.api'
```

ดึงฟังก์ชันแก้โปรไฟล์และอัปโหลดรูป

**บรรทัด 22**

```tsx
import Avatar from '../../components/ui/Avatar'
```

ดึงรูปโปรไฟล์

**บรรทัด 23**

```tsx
import Button from '../../components/ui/Button'
```

ดึงปุ่ม

**บรรทัด 24**

```tsx
import { useAuth } from '../../hooks/useAuth'
```

ดึงทางลัดระบบล็อกอิน

**บรรทัด 25**

```tsx
import { toast } from '../../hooks/useToast'
```

ดึงฟังก์ชันข้อความแจ้งเตือนชั่วคราว

**บรรทัด 26**

```tsx
import { blobToDataUrl, downscaleImage } from '../../utils/file'
```

ดึงตัวช่วยแปลงไฟล์เป็นข้อความ และย่อรูป

**บรรทัด 27**

```tsx
import AccountHead from './AccountHead'
```

ดึงหัวหน้า

**บรรทัด 29–31**

```tsx
type EditProfileFormProps = {
  onDone: () => void
}
```

รับค่า onDone (เสร็จหรือยกเลิกแล้วทำอะไร)

**บรรทัด 33**

```tsx
/** ฟอร์ม Edit profile */
```

คอมเมนต์

**บรรทัด 34**

```tsx
export default function EditProfileForm({ onDone }: EditProfileFormProps) {
```

ประกาศชิ้นส่วน EditProfileForm

**บรรทัด 35**

```tsx
  const { user: me, refresh } = useAuth()
```

หยิบผู้ใช้ที่ล็อกอินอยู่ และฟังก์ชันโหลดข้อมูลผู้ใช้ใหม่

**บรรทัด 36**

```tsx
  const fileRef = useRef<HTMLInputElement>(null)
```

ตัวชี้ไปที่ช่องเลือกไฟล์รูป (ซ่อนไว้)

**บรรทัด 37–42**

```tsx
  const [f, setF] = useState({
    firstName: me?.firstName ?? '',
    lastName: me?.lastName ?? '',
    empId: me?.empId ?? '',
    jobTitle: me?.jobTitle ?? '',
  })
```

ค่าในฟอร์ม เริ่มต้นจากข้อมูลปัจจุบันของผู้ใช้

**บรรทัด 43**

```tsx
  const [avatar, setAvatar] = useState<{ preview: string; blob: Blob } | null>(null)
```

รูปใหม่ที่เลือก (ตัวอย่างสำหรับแสดง + ไฟล์จริงสำหรับอัปโหลด) — null = ยังไม่เปลี่ยน

**บรรทัด 45**

```tsx
  /** เปลี่ยนรูปโปรไฟล์ (ย่อรูปก่อน แล้วแสดงตัวอย่าง) */
```

คอมเมนต์

**บรรทัด 46**

```tsx
  async function handleAvatarChange(file: File) {
```

ฟังก์ชัน handleAvatarChange รับไฟล์รูป

**บรรทัด 47**

```tsx
    try {
```

เริ่มลองทำ

**บรรทัด 48**

```tsx
      const blob = await downscaleImage(file, 320, 0.85)
```

ย่อรูปให้ด้านยาวไม่เกิน 320 พิกเซล คุณภาพ 85%

**บรรทัด 49**

```tsx
      setAvatar({ blob, preview: await blobToDataUrl(blob) })
```

เก็บไฟล์ที่ย่อแล้ว และแปลงเป็นข้อความเพื่อแสดงตัวอย่างทันที

**บรรทัด 50–52**

```tsx
    } catch {
      toast('ไฟล์รูปไม่ถูกต้อง', 'err')
    }
```

ถ้าไม่ใช่รูปหรือไฟล์เสีย แสดง "ไฟล์รูปไม่ถูกต้อง"

**บรรทัด 53**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 55**

```tsx
  /** บันทึก */
```

คอมเมนต์

**บรรทัด 56**

```tsx
  async function handleSubmit() {
```

ฟังก์ชัน handleSubmit (กด Save changes)

**บรรทัด 57**

```tsx
    if (!f.firstName.trim()) return toast('กรุณากรอก First name', 'err')
```

ถ้าไม่ได้กรอกชื่อ แสดงข้อความสีแดงแล้วหยุด

**บรรทัด 58–63**

```tsx
    await updateProfile({
      firstName: f.firstName.trim(),
      lastName: f.lastName.trim(),
      empId: f.empId.trim(),
      jobTitle: f.jobTitle.trim(),
    })
```

บันทึกข้อมูลส่วนตัว (ตัดช่องว่างหัวท้าย)

**บรรทัด 64**

```tsx
    if (avatar) await uploadAvatar(avatar.blob)
```

ถ้าเลือกรูปใหม่ไว้ อัปโหลดรูป

**บรรทัด 65**

```tsx
    await refresh()
```

โหลดข้อมูลผู้ใช้ใหม่ — ชื่อและรูปที่มุมขวาบนจะเปลี่ยนตามทันที

**บรรทัด 66**

```tsx
    toast('บันทึกโปรไฟล์แล้ว')
```

แสดง "บันทึกโปรไฟล์แล้ว"

**บรรทัด 67**

```tsx
    onDone()
```

กลับหน้า My Account

**บรรทัด 68**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 70–75**

```tsx
  const field = (label: string, key: keyof typeof f) => (
    <label className="fld">
      {label}
      <input className="in" value={f[key]} onChange={(e) => setF({ ...f, [key]: e.target.value })} />
    </label>
  )
```

ฟังก์ชันย่อ field: สร้างช่องกรอกพร้อมป้ายชื่อ ผูกกับค่าในฟอร์ม

**บรรทัด 77**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 78**

```tsx
    <div className="card acc">
```

การ์ด

**บรรทัด 79**

```tsx
      <AccountHead title="Edit profile" sub="Update your personal information." />
```

หัวหน้า "Edit profile"

**บรรทัด 80**

```tsx
      <h2 className="sub-title s">Personal information</h2>
```

หัวข้อ "Personal information"

**บรรทัด 81**

```tsx
      <div className="edit-grid">
```

กล่องแบ่งซ้าย (ช่องกรอก) / ขวา (รูป)

**บรรทัด 82–87**

```tsx
        <div className="edit-fields">
          {field('First name', 'firstName')}
          {field('Last name', 'lastName')}
          {field('Employee ID', 'empId')}
          {field('Job title', 'jobTitle')}
        </div>
```

ช่องกรอก 4 ช่อง

**บรรทัด 88–90**

```tsx
        <div className="avatar-big clickable" title="คลิกเพื่อเปลี่ยนรูปโปรไฟล์" onClick={() => fileRef.current?.click()}>
          <Avatar user={{ avatar: avatar?.preview ?? me?.avatar }} size={190} />
        </div>
```

รูปโปรไฟล์ใหญ่ — กดแล้วเปิดหน้าต่างเลือกไฟล์ (แสดงรูปใหม่ถ้าเลือกแล้ว ไม่งั้นรูปเดิม)

**บรรทัด 91–100**

```tsx
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          hidden
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) handleAvatarChange(file)
          }}
        />
```

ช่องเลือกไฟล์รูป (ซ่อน) — เลือกแล้วเรียก handleAvatarChange

**บรรทัด 101**

```tsx
      </div>
```

ปิดกล่องแบ่ง

**บรรทัด 102**

```tsx
      <hr className="thin" />
```

เส้นคั่น

**บรรทัด 103–108**

```tsx
      <div className="acc-actions">
        <Button onClick={onDone}>Cancel</Button>
        <Button variant="blue" onClick={handleSubmit}>
          Save changes
        </Button>
      </div>
```

ปุ่ม Cancel (กลับ) และ Save changes

**บรรทัด 109–111**

```tsx
    </div>
  )
}
```

ปิดการ์ด ปิดการส่งคืน และปิดชิ้นส่วน
