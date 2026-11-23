# `frontend/src/components/ui/ConfirmDialog.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/ui/ConfirmDialog.tsx`](../../../../../../../frontend/src/components/ui/ConfirmDialog.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

หน้าต่างถามยืนยันก่อนทำสิ่งที่ย้อนกลับไม่ได้ (เช่น ลบ) — มีปุ่ม Cancel กับปุ่มยืนยัน สร้างจาก Modal

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (16 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 17**

```tsx
import Button from './Button'
```

ดึงปุ่ม

**บรรทัด 18**

```tsx
import Modal from './Modal'
```

ดึงหน้าต่างกลางจอ

**บรรทัด 20**

```tsx
type ConfirmDialogProps = {
```

เริ่มบอกค่าที่รับ

**บรรทัด 21**

```tsx
  open: boolean
```

open — เปิดอยู่ไหม

**บรรทัด 22**

```tsx
  message: string
```

message — คำถามที่แสดง

**บรรทัด 23**

```tsx
  title?: string
```

title — หัวเรื่อง

**บรรทัด 24**

```tsx
  okLabel?: string
```

okLabel — ข้อความบนปุ่มยืนยัน

**บรรทัด 25**

```tsx
  danger?: boolean
```

danger — ปุ่มยืนยันเป็นสีแดงไหม (ใช้กับการลบ)

**บรรทัด 26**

```tsx
  onConfirm: () => void
```

onConfirm — ทำอะไรเมื่อกดยืนยัน

**บรรทัด 27**

```tsx
  onCancel: () => void
```

onCancel — ทำอะไรเมื่อยกเลิก

**บรรทัด 28**

```tsx
}
```

ปิดรายการ

**บรรทัด 30**

```tsx
/** ยืนยันก่อนทำรายการ (เช่น Delete) */
```

คอมเมนต์

**บรรทัด 31**

```tsx
export default function ConfirmDialog({ open, message, title = 'Confirm', okLabel = 'OK', danger, onConfirm, onCancel }: ConfirmDialogProps) {
```

ประกาศชิ้นส่วน พร้อมค่าเริ่มต้น (หัวเรื่อง Confirm, ปุ่ม OK)

**บรรทัด 32**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 33–45**

```tsx
    <Modal
      open={open}
      title={title}
      onClose={onCancel}
      footer={
        <>
          <Button onClick={onCancel}>Cancel</Button>
          <Button variant={danger ? 'danger' : 'primary'} onClick={onConfirm}>
            {okLabel}
          </Button>
        </>
      }
    >
```

ใช้หน้าต่างกลางจอ: ส่งค่าเปิด/หัวเรื่อง, ปิดหน้าต่าง = ยกเลิก, และกำหนดปุ่มด้านล่าง 2 ปุ่ม
(23) ปุ่ม Cancel, (24-26) ปุ่มยืนยัน — สีแดงถ้า danger ไม่งั้นสีหลัก

**บรรทัด 46**

```tsx
      <p className="confirm-msg">{message}</p>
```

ข้อความคำถามในหน้าต่าง

**บรรทัด 47–49**

```tsx
    </Modal>
  )
}
```

ปิดหน้าต่าง ปิดการส่งคืน และปิดชิ้นส่วน
