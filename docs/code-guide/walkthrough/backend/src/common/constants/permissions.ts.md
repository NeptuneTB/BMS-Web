# `backend/src/common/constants/permissions.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/common/constants/permissions.ts`](../../../../../../../backend/src/common/constants/permissions.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

รายชื่อสิทธิ์ทั้งหมดในระบบ — ยังว่าง (รอกำหนดตารางสิทธิ์จริงกับองค์กร)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10**

```ts
/** รายการ permission ทั้งหมด (resource:action) — กำหนด Permission Matrix จริงกับองค์กร */
```

คอมเมนต์: สิทธิ์เขียนแบบ "ข้อมูล:การกระทำ"

**บรรทัด 11**

```ts
export const PERMISSIONS = {
```

เริ่มรายการ

**บรรทัด 12**

```ts
  // TODO: equipment:read, equipment:write, inspections:record, work-orders:assign, reports:export, users:manage ...
```

ป้ายยังไม่ได้ทำ พร้อมตัวอย่างชื่อสิทธิ์ เช่น equipment:read (ดูอุปกรณ์)

**บรรทัด 13**

```ts
} as const;
```

ปิดรายการ (ค่าตายตัว)
