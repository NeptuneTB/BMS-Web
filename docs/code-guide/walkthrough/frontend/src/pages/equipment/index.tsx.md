# `frontend/src/pages/equipment/index.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/pages/equipment/index.tsx`](../../../../../../../frontend/src/pages/equipment/index.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

หน้าทะเบียนอุปกรณ์ทั้งหมด — ยังเป็นโครงว่าง (ฟังก์ชัน Import จาก Excel จะไม่ทำ เพราะตกลงว่าไม่ต้องนำเข้าข้อมูล)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (10 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 11**

```tsx
/** ทะเบียนอุปกรณ์ทั้งหมด (ค้นหา / กรอง / import) */
```

คอมเมนต์

**บรรทัด 12**

```tsx
export default function EquipmentList() {
```

ประกาศหน้า EquipmentList

**บรรทัด 13–16**

```tsx
  /** เพิ่มอุปกรณ์ */
  function openCreate() {
    // TODO
  }
```

openCreate — เปิดฟอร์มเพิ่มอุปกรณ์: ยังไม่ได้ทำ

**บรรทัด 18–21**

```tsx
  /** รายละเอียด */
  function openDetail(id: string) {
    // TODO
  }
```

openDetail — เปิดรายละเอียดอุปกรณ์: ยังไม่ได้ทำ

**บรรทัด 23–26**

```tsx
  /** Import จาก Excel */
  function openImport() {
    // TODO
  }
```

openImport — นำเข้าจาก Excel: ยังไม่ได้ทำ (ตัดออกจากขอบเขตแล้ว)

**บรรทัด 28**

```tsx
  void [openCreate, openDetail, openImport]
```

แตะชื่อฟังก์ชันกันเครื่องมือตรวจโค้ดเตือน

**บรรทัด 29**

```tsx
  return null
```

ยังไม่แสดงอะไร

**บรรทัด 30**

```tsx
}
```

ปิดหน้า
