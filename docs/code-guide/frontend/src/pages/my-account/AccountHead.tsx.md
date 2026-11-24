# `frontend/src/pages/my-account/AccountHead.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/my-account/`](README.md) · ไฟล์จริง: [`frontend/src/pages/my-account/AccountHead.tsx`](../../../../../../frontend/src/pages/my-account/AccountHead.tsx)

## ไฟล์นี้ทำอะไร

หัวของหน้า My Account และฟอร์มย่อย: ชื่อหน้า + คำอธิบาย + เส้นคั่น

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/pages/my-account/ChangePasswordForm.tsx`](ChangePasswordForm.tsx.md)
- [`frontend/src/pages/my-account/EditProfileForm.tsx`](EditProfileForm.tsx.md)
- [`frontend/src/pages/my-account/index.tsx`](index.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
/** หัวหน้า My Account: ชื่อ + คำอธิบาย + เส้นคั่น */
```

คอมเมนต์

**บรรทัด 2**

```tsx
export default function AccountHead({ title, sub }: { title: string; sub: string }) {
```

ประกาศชิ้นส่วน รับ title (ชื่อหน้า) และ sub (คำอธิบาย)

**บรรทัด 3**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 4**

```tsx
    <>
```

กลุ่มเปล่า

**บรรทัด 5**

```tsx
      <h1 className="page-title">{title}</h1>
```

ชื่อหน้า

**บรรทัด 6**

```tsx
      <p className="page-sub">{sub}</p>
```

คำอธิบาย

**บรรทัด 7**

```tsx
      <hr className="thin" />
```

เส้นคั่นบาง

**บรรทัด 8–10**

```tsx
    </>
  )
}
```

ปิดกลุ่ม ปิดการส่งคืน และปิดชิ้นส่วน
