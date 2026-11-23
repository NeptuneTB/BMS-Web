# `frontend/src/pages/inspections/InspectionRun.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/pages/inspections/InspectionRun.tsx`](../../../../../../../frontend/src/pages/inspections/InspectionRun.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

หน้าบันทึกผลตรวจ — ยังเป็นโครงว่าง
(คอมเมนต์ในไฟล์ยังเขียนตามแผนเดิม: pass-fail-N/A และสร้าง Work Order จากผลตรวจ — ตอนนี้ตกลงแล้วว่าคำตอบเป็นแค่ ผ่าน/ไม่ผ่าน
ผลไม่ผ่านแค่แจ้งเตือนในกระดิ่ง และผลตรวจต้องรอ Admin อนุมัติ)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10–12**

```tsx
type InspectionRunProps = {
  occurrenceId: string
}
```

รับค่า occurrenceId (รอบตรวจที่บันทึก)

**บรรทัด 14**

```tsx
/** หน้าบันทึกผลตรวจ: checklist / pass-fail-N/A / finding / รูป */
```

คอมเมนต์

**บรรทัด 15**

```tsx
export default function InspectionRun(_props: InspectionRunProps) {
```

ประกาศชิ้นส่วน

**บรรทัด 16–19**

```tsx
  /** เริ่มตรวจ */
  function start() {
    // TODO
  }
```

start — เริ่มตรวจ: ยังไม่ได้ทำ

**บรรทัด 21–24**

```tsx
  /** บันทึกร่าง */
  function saveDraft() {
    // TODO
  }
```

saveDraft — บันทึกร่าง: ยังไม่ได้ทำ

**บรรทัด 26–29**

```tsx
  /** ปิดรอบตรวจ */
  function complete() {
    // TODO
  }
```

complete — ส่งผลตรวจ: ยังไม่ได้ทำ

**บรรทัด 31–34**

```tsx
  /** สร้าง Work Order จาก finding */
  function createWorkOrder(findingId: string) {
    // TODO
  }
```

createWorkOrder — สร้างงานซ่อมจากสิ่งที่พบ: ยังไม่ได้ทำ

**บรรทัด 36**

```tsx
  void [start, saveDraft, complete, createWorkOrder]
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
