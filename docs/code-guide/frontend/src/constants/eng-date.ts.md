# `frontend/src/constants/eng-date.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/constants/`](README.md) · ไฟล์จริง: [`frontend/src/constants/eng-date.ts`](../../../../../frontend/src/constants/eng-date.ts)

## ไฟล์นี้ทำอะไร

ชื่อเดือนและชื่อวันแบบย่อภาษาอังกฤษ — ไฟล์ซ้ำซ้อน ยังไม่มีไฟล์ไหนใช้ (constants/date.ts มี ENGLISH_MONTHS / ENGLISH_DOW อยู่แล้ว) ลบได้
ระวัง: ชื่อตัวแปรเป็น THAI_MONTHS / THAI_DOW แต่ค่าข้างในเป็นภาษาอังกฤษ

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
export const THAI_MONTHS = [
```

เริ่มรายการชื่อเดือน (ชื่อตัวแปรเป็น THAI_MONTHS แต่ค่าเป็นภาษาอังกฤษ)

**บรรทัด 2–13**

```ts
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
```

January ถึง December

**บรรทัด 14**

```ts
];
```

ปิดรายการ

**บรรทัด 15**

```ts
export const THAI_DOW = ["Sun.", "Mon.", "Tue.", "Wed.", "Thu.", "Fri.", "Sat."];
```

ชื่อวันแบบย่อภาษาอังกฤษ Sun. ถึง Sat. (ชื่อตัวแปร THAI_DOW)
