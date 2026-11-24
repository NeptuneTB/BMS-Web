# `frontend/src/pages/equipment/index.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/equipment/`](README.md) · ไฟล์จริง: [`frontend/src/pages/equipment/index.tsx`](../../../../../../frontend/src/pages/equipment/index.tsx)

## ไฟล์นี้ทำอะไร

หน้าทะเบียนอุปกรณ์ทั้งหมด — ยังเป็นโครงว่าง (ฟังก์ชัน Import จาก Excel จะไม่ทำ เพราะตกลงว่าไม่ต้องนำเข้าข้อมูล)

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/app/router/routes.tsx`](../../app/router/routes.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
/** ทะเบียนอุปกรณ์ทั้งหมด (ค้นหา / กรอง / import) */
```

คอมเมนต์

**บรรทัด 2**

```tsx
export default function EquipmentList() {
```

ประกาศหน้า EquipmentList

**บรรทัด 3–6**

```tsx
  /** เพิ่มอุปกรณ์ */
  function openCreate() {
    // TODO
  }
```

openCreate — เปิดฟอร์มเพิ่มอุปกรณ์: ยังไม่ได้ทำ

**บรรทัด 8–11**

```tsx
  /** รายละเอียด */
  function openDetail(id: string) {
    // TODO
  }
```

openDetail — เปิดรายละเอียดอุปกรณ์: ยังไม่ได้ทำ

**บรรทัด 13–16**

```tsx
  /** Import จาก Excel */
  function openImport() {
    // TODO
  }
```

openImport — นำเข้าจาก Excel: ยังไม่ได้ทำ (ตัดออกจากขอบเขตแล้ว)

**บรรทัด 18**

```tsx
  void [openCreate, openDetail, openImport]
```

แตะชื่อฟังก์ชันกันเครื่องมือตรวจโค้ดเตือน

**บรรทัด 19**

```tsx
  return null
```

ยังไม่แสดงอะไร

**บรรทัด 20**

```tsx
}
```

ปิดหน้า
