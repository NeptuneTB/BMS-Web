# `frontend/src/pages/notifications/index.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/notifications/`](README.md) · ไฟล์จริง: [`frontend/src/pages/notifications/index.tsx`](../../../../../../frontend/src/pages/notifications/index.tsx)

## ไฟล์นี้ทำอะไร

หน้ารวมแจ้งเตือนทั้งหมด — ยังเป็นโครงว่าง (ตอนนี้ดูแจ้งเตือนผ่านกระดิ่งด้านบน)

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/app/router/routes.tsx`](../../app/router/routes.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
/** ศูนย์แจ้งเตือน (in-app) */
```

คอมเมนต์

**บรรทัด 2**

```tsx
export default function Notifications() {
```

ประกาศหน้า Notifications

**บรรทัด 3–6**

```tsx
  /** อ่านแล้ว */
  function markRead(id: string) {
    // TODO
  }
```

markRead — ทำเครื่องหมายว่าอ่านแล้ว: ยังไม่ได้ทำ

**บรรทัด 8–11**

```tsx
  /** อ่านทั้งหมด */
  function markAllRead() {
    // TODO
  }
```

markAllRead — อ่านทั้งหมด: ยังไม่ได้ทำ

**บรรทัด 13**

```tsx
  void [markRead, markAllRead]
```

แตะชื่อฟังก์ชันกันเครื่องมือตรวจโค้ดเตือน

**บรรทัด 14**

```tsx
  return null
```

ยังไม่แสดงอะไร

**บรรทัด 15**

```tsx
}
```

ปิดหน้า
