# `backend/src/common/enums/recurrence.enum.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/enums/`](README.md) · ไฟล์จริง: [`backend/src/common/enums/recurrence.enum.ts`](../../../../../../backend/src/common/enums/recurrence.enum.ts)

## ไฟล์นี้ทำอะไร

ชนิดรอบตรวจ — ผู้สร้างเลือกเองต่อแผน และรอบถัดไปนับจากวันที่กำหนดไว้เสมอ

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** ชนิดรอบตรวจ — ผู้สร้างเลือกเองต่อแผน; รอบถัดไปนับจากวันที่กำหนดไว้เสมอ (ไม่นับจากวันที่ตรวจเสร็จ) */
```

คอมเมนต์

**บรรทัด 2**

```ts
export enum RecurrenceType {
```

เริ่มรายการ

**บรรทัด 3**

```ts
  EveryNDays = 'EVERY_N_DAYS',
```

EveryNDays — ทุก N วัน

**บรรทัด 4**

```ts
  Weekly = 'WEEKLY',
```

Weekly — รายสัปดาห์

**บรรทัด 5**

```ts
  Monthly = 'MONTHLY',
```

Monthly — รายเดือน

**บรรทัด 6**

```ts
  Yearly = 'YEARLY',
```

Yearly — รายปี

**บรรทัด 7**

```ts
  Custom = 'CUSTOM',
```

Custom — กำหนดเอง

**บรรทัด 8**

```ts
}
```

ปิดรายการ
