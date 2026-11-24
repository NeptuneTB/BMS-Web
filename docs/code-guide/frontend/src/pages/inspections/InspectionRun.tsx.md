# `frontend/src/pages/inspections/InspectionRun.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/inspections/`](README.md) · ไฟล์จริง: [`frontend/src/pages/inspections/InspectionRun.tsx`](../../../../../../frontend/src/pages/inspections/InspectionRun.tsx)

## ไฟล์นี้ทำอะไร

หน้าบันทึกผลตรวจ — ยังเป็นโครงว่าง
(คอมเมนต์ในไฟล์ยังเขียนตามแผนเดิม: pass-fail-N/A และสร้าง Work Order จากผลตรวจ — ตอนนี้ตกลงแล้วว่าคำตอบเป็นแค่ ผ่าน/ไม่ผ่าน
ผลไม่ผ่านแค่แจ้งเตือนในกระดิ่ง และผลตรวจต้องรอ Admin อนุมัติ)

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1–3**

```tsx
type InspectionRunProps = {
  occurrenceId: string
}
```

รับค่า occurrenceId (รอบตรวจที่บันทึก)

**บรรทัด 5**

```tsx
/** หน้าบันทึกผลตรวจ: checklist / pass-fail-N/A / finding / รูป */
```

คอมเมนต์

**บรรทัด 6**

```tsx
export default function InspectionRun(_props: InspectionRunProps) {
```

ประกาศชิ้นส่วน

**บรรทัด 7–10**

```tsx
  /** เริ่มตรวจ */
  function start() {
    // TODO
  }
```

start — เริ่มตรวจ: ยังไม่ได้ทำ

**บรรทัด 12–15**

```tsx
  /** บันทึกร่าง */
  function saveDraft() {
    // TODO
  }
```

saveDraft — บันทึกร่าง: ยังไม่ได้ทำ

**บรรทัด 17–20**

```tsx
  /** ปิดรอบตรวจ */
  function complete() {
    // TODO
  }
```

complete — ส่งผลตรวจ: ยังไม่ได้ทำ

**บรรทัด 22–25**

```tsx
  /** สร้าง Work Order จาก finding */
  function createWorkOrder(findingId: string) {
    // TODO
  }
```

createWorkOrder — สร้างงานซ่อมจากสิ่งที่พบ: ยังไม่ได้ทำ

**บรรทัด 27**

```tsx
  void [start, saveDraft, complete, createWorkOrder]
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
