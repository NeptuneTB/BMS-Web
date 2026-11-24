# `backend/src/common/constants/permissions.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/constants/`](README.md) · ไฟล์จริง: [`backend/src/common/constants/permissions.ts`](../../../../../../backend/src/common/constants/permissions.ts)

## ไฟล์นี้ทำอะไร

รายชื่อสิทธิ์ทั้งหมดในระบบ — ยังว่าง (รอกำหนดตารางสิทธิ์จริงกับองค์กร)

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** รายการ permission ทั้งหมด (resource:action) — กำหนด Permission Matrix จริงกับองค์กร */
```

คอมเมนต์: สิทธิ์เขียนแบบ "ข้อมูล:การกระทำ"

**บรรทัด 2**

```ts
export const PERMISSIONS = {
```

เริ่มรายการ

**บรรทัด 3**

```ts
  // TODO: equipment:read, equipment:write, inspections:record, work-orders:assign, reports:export, users:manage ...
```

ป้ายยังไม่ได้ทำ พร้อมตัวอย่างชื่อสิทธิ์ เช่น equipment:read (ดูอุปกรณ์)

**บรรทัด 4**

```ts
} as const;
```

ปิดรายการ (ค่าตายตัว)
