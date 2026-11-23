# `frontend/src/pages/notifications/index.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/pages/notifications/index.tsx`](../../../../../../../frontend/src/pages/notifications/index.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

หน้ารวมแจ้งเตือนทั้งหมด — ยังเป็นโครงว่าง (ตอนนี้ดูแจ้งเตือนผ่านกระดิ่งด้านบน)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (10 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 11**

```tsx
/** ศูนย์แจ้งเตือน (in-app) */
```

คอมเมนต์

**บรรทัด 12**

```tsx
export default function Notifications() {
```

ประกาศหน้า Notifications

**บรรทัด 13–16**

```tsx
  /** อ่านแล้ว */
  function markRead(id: string) {
    // TODO
  }
```

markRead — ทำเครื่องหมายว่าอ่านแล้ว: ยังไม่ได้ทำ

**บรรทัด 18–21**

```tsx
  /** อ่านทั้งหมด */
  function markAllRead() {
    // TODO
  }
```

markAllRead — อ่านทั้งหมด: ยังไม่ได้ทำ

**บรรทัด 23**

```tsx
  void [markRead, markAllRead]
```

แตะชื่อฟังก์ชันกันเครื่องมือตรวจโค้ดเตือน

**บรรทัด 24**

```tsx
  return null
```

ยังไม่แสดงอะไร

**บรรทัด 25**

```tsx
}
```

ปิดหน้า
