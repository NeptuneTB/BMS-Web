# `backend/src/common/enums/record-status.enum.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/common/enums/record-status.enum.ts`](../../../../../../../backend/src/common/enums/record-status.enum.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

สถานะของ Request ตาม mockup (ค่ายังเป็นภาษาอังกฤษแบบเดิม — หน้าเว็บใช้ภาษาไทยแล้ว ต้องจับคู่ตอนต่อ backend จริง)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (10 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 11**

```ts
/** สถานะงาน (Work Status) */
```

คอมเมนต์

**บรรทัด 12**

```ts
export enum RecordStatus {
```

เริ่มรายการ

**บรรทัด 13**

```ts
  Pending = 'Pending',
```

Pending — รอดำเนินการ

**บรรทัด 14**

```ts
  InProgress = 'In Progress',
```

InProgress — กำลังดำเนินการ

**บรรทัด 15**

```ts
  Completed = 'Completed',
```

Completed — เสร็จสิ้น

**บรรทัด 16**

```ts
  Cancelled = 'Cancelled',
```

Cancelled — ยกเลิก

**บรรทัด 17**

```ts
}
```

ปิดรายการ
