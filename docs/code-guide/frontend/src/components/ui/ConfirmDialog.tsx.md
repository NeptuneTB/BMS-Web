# `frontend/src/components/ui/ConfirmDialog.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/ui/`](README.md) · ไฟล์จริง: [`frontend/src/components/ui/ConfirmDialog.tsx`](../../../../../../frontend/src/components/ui/ConfirmDialog.tsx)

## ไฟล์นี้ทำอะไร

หน้าต่างถามยืนยันก่อนทำสิ่งที่ย้อนกลับไม่ได้ (เช่น ลบ) — มีปุ่ม Cancel กับปุ่มยืนยัน สร้างจาก Modal

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/components/ui/Button.tsx`](Button.tsx.md)
- [`frontend/src/components/ui/Modal.tsx`](Modal.tsx.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/MoreMenu.tsx`](../detail/MoreMenu.tsx.md)
- [`frontend/src/components/detail/sections/ReportSection.tsx`](../detail/sections/ReportSection.tsx.md)
- [`frontend/src/pages/manage/ManagePanel.tsx`](../../pages/manage/ManagePanel.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import Button from './Button'
```

ดึงปุ่ม

**บรรทัด 2**

```tsx
import Modal from './Modal'
```

ดึงหน้าต่างกลางจอ

**บรรทัด 4**

```tsx
type ConfirmDialogProps = {
```

เริ่มบอกค่าที่รับ

**บรรทัด 5**

```tsx
  open: boolean
```

open — เปิดอยู่ไหม

**บรรทัด 6**

```tsx
  message: string
```

message — คำถามที่แสดง

**บรรทัด 7**

```tsx
  title?: string
```

title — หัวเรื่อง

**บรรทัด 8**

```tsx
  okLabel?: string
```

okLabel — ข้อความบนปุ่มยืนยัน

**บรรทัด 9**

```tsx
  danger?: boolean
```

danger — ปุ่มยืนยันเป็นสีแดงไหม (ใช้กับการลบ)

**บรรทัด 10**

```tsx
  onConfirm: () => void
```

onConfirm — ทำอะไรเมื่อกดยืนยัน

**บรรทัด 11**

```tsx
  onCancel: () => void
```

onCancel — ทำอะไรเมื่อยกเลิก

**บรรทัด 12**

```tsx
}
```

ปิดรายการ

**บรรทัด 14**

```tsx
/** ยืนยันก่อนทำรายการ (เช่น Delete) */
```

คอมเมนต์

**บรรทัด 15**

```tsx
export default function ConfirmDialog({ open, message, title = 'Confirm', okLabel = 'OK', danger, onConfirm, onCancel }: ConfirmDialogProps) {
```

ประกาศชิ้นส่วน พร้อมค่าเริ่มต้น (หัวเรื่อง Confirm, ปุ่ม OK)

**บรรทัด 16**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 17–29**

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

**บรรทัด 30**

```tsx
      <p className="confirm-msg">{message}</p>
```

ข้อความคำถามในหน้าต่าง

**บรรทัด 31–33**

```tsx
    </Modal>
  )
}
```

ปิดหน้าต่าง ปิดการส่งคืน และปิดชิ้นส่วน
