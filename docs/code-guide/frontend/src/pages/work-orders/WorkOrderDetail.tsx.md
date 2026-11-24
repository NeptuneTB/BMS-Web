# `frontend/src/pages/work-orders/WorkOrderDetail.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/work-orders/`](README.md) · ไฟล์จริง: [`frontend/src/pages/work-orders/WorkOrderDetail.tsx`](../../../../../../frontend/src/pages/work-orders/WorkOrderDetail.tsx)

## ไฟล์นี้ทำอะไร

หน้ารายละเอียดงานซ่อม — ยังเป็นโครงว่าง

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1–3**

```tsx
type WorkOrderDetailProps = {
  workOrderId: string
}
```

รับค่า workOrderId

**บรรทัด 5**

```tsx
/** รายละเอียด Work Order: tasks / notes / ไฟล์ / เปลี่ยนสถานะ */
```

คอมเมนต์

**บรรทัด 6**

```tsx
export default function WorkOrderDetail(_props: WorkOrderDetailProps) {
```

ประกาศชิ้นส่วน

**บรรทัด 7–10**

```tsx
  /** เปลี่ยนสถานะ */
  function changeStatus(to: string) {
    // TODO
  }
```

changeStatus — เปลี่ยนสถานะ: ยังไม่ได้ทำ

**บรรทัด 12–15**

```tsx
  /** มอบหมาย */
  function assign(userId: string) {
    // TODO
  }
```

assign — มอบหมายช่าง: ยังไม่ได้ทำ

**บรรทัด 17–20**

```tsx
  /** บันทึกการซ่อม */
  function addNote(note: string) {
    // TODO
  }
```

addNote — บันทึกการซ่อม: ยังไม่ได้ทำ

**บรรทัด 22–25**

```tsx
  /** ตรวจรับและปิดงาน */
  function verifyAndClose() {
    // TODO
  }
```

verifyAndClose — ตรวจรับและปิดงาน (ต้องให้ Admin อนุมัติ): ยังไม่ได้ทำ

**บรรทัด 27**

```tsx
  void [changeStatus, assign, addNote, verifyAndClose]
```

แตะชื่อฟังก์ชันกันเครื่องมือตรวจโค้ดเตือน

**บรรทัด 28**

```tsx
  return null
```

ยังไม่แสดงอะไร

**บรรทัด 29**

```tsx
}
```

ปิดชิ้นส่วน
