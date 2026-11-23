# `frontend/src/pages/work-orders/WorkOrderDetail.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/pages/work-orders/WorkOrderDetail.tsx`](../../../../../../../frontend/src/pages/work-orders/WorkOrderDetail.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

หน้ารายละเอียดงานซ่อม — ยังเป็นโครงว่าง

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10–12**

```tsx
type WorkOrderDetailProps = {
  workOrderId: string
}
```

รับค่า workOrderId

**บรรทัด 14**

```tsx
/** รายละเอียด Work Order: tasks / notes / ไฟล์ / เปลี่ยนสถานะ */
```

คอมเมนต์

**บรรทัด 15**

```tsx
export default function WorkOrderDetail(_props: WorkOrderDetailProps) {
```

ประกาศชิ้นส่วน

**บรรทัด 16–19**

```tsx
  /** เปลี่ยนสถานะ */
  function changeStatus(to: string) {
    // TODO
  }
```

changeStatus — เปลี่ยนสถานะ: ยังไม่ได้ทำ

**บรรทัด 21–24**

```tsx
  /** มอบหมาย */
  function assign(userId: string) {
    // TODO
  }
```

assign — มอบหมายช่าง: ยังไม่ได้ทำ

**บรรทัด 26–29**

```tsx
  /** บันทึกการซ่อม */
  function addNote(note: string) {
    // TODO
  }
```

addNote — บันทึกการซ่อม: ยังไม่ได้ทำ

**บรรทัด 31–34**

```tsx
  /** ตรวจรับและปิดงาน */
  function verifyAndClose() {
    // TODO
  }
```

verifyAndClose — ตรวจรับและปิดงาน (ต้องให้ Admin อนุมัติ): ยังไม่ได้ทำ

**บรรทัด 36**

```tsx
  void [changeStatus, assign, addNote, verifyAndClose]
```

แตะชื่อฟังก์ชันกันเครื่องมือตรวจโค้ดเตือน

**บรรทัด 37**

```tsx
  return null
```

ยังไม่แสดงอะไร

**บรรทัด 38**

```tsx
}
```

ปิดชิ้นส่วน
