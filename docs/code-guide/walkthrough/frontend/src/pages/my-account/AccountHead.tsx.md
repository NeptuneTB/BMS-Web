# `frontend/src/pages/my-account/AccountHead.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/pages/my-account/AccountHead.tsx`](../../../../../../../frontend/src/pages/my-account/AccountHead.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

หัวของหน้า My Account และฟอร์มย่อย: ชื่อหน้า + คำอธิบาย + เส้นคั่น

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (12 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 13**

```tsx
/** หัวหน้า My Account: ชื่อ + คำอธิบาย + เส้นคั่น */
```

คอมเมนต์

**บรรทัด 14**

```tsx
export default function AccountHead({ title, sub }: { title: string; sub: string }) {
```

ประกาศชิ้นส่วน รับ title (ชื่อหน้า) และ sub (คำอธิบาย)

**บรรทัด 15**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 16**

```tsx
    <>
```

กลุ่มเปล่า

**บรรทัด 17**

```tsx
      <h1 className="page-title">{title}</h1>
```

ชื่อหน้า

**บรรทัด 18**

```tsx
      <p className="page-sub">{sub}</p>
```

คำอธิบาย

**บรรทัด 19**

```tsx
      <hr className="thin" />
```

เส้นคั่นบาง

**บรรทัด 20–22**

```tsx
    </>
  )
}
```

ปิดกลุ่ม ปิดการส่งคืน และปิดชิ้นส่วน
