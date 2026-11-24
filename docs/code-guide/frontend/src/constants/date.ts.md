# `frontend/src/constants/date.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/constants/`](README.md) · ไฟล์จริง: [`frontend/src/constants/date.ts`](../../../../../frontend/src/constants/date.ts)

## ไฟล์นี้ทำอะไร

ชื่อเดือนและชื่อวันแบบย่อ ทั้งภาษาไทยและภาษาอังกฤษ สำหรับแสดงในปฏิทิน

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/calendar/CalendarModal.tsx`](../components/calendar/CalendarModal.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
export const THAI_MONTHS = [
```

เริ่มรายการชื่อเดือนภาษาไทย (เรียงจากเดือนที่ 1)

**บรรทัด 2–13**

```ts
  "มกราคม",
  "กุมภาพันธ์",
  "มีนาคม",
  "เมษายน",
  "พฤษภาคม",
  "มิถุนายน",
  "กรกฎาคม",
  "สิงหาคม",
  "กันยายน",
  "ตุลาคม",
  "พฤศจิกายน",
  "ธันวาคม",
```

มกราคม ถึง ธันวาคม

**บรรทัด 14**

```ts
];
```

ปิดรายการ

**บรรทัด 15**

```ts
export const THAI_DOW = ["อา.", "จ.", "อ.", "พ.", "พฤ.", "ศ.", "ส."];
```

ชื่อวันแบบย่อภาษาไทย เริ่มจากวันอาทิตย์ (อา. จ. อ. พ. พฤ. ศ. ส.)

**บรรทัด 16**

```ts
export const ENGLISH_MONTHS = [
```

เริ่มรายการชื่อเดือนภาษาอังกฤษ

**บรรทัด 17–28**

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

**บรรทัด 29**

```ts
];
```

ปิดรายการ

**บรรทัด 30**

```ts
export const ENGLISH_DOW = [
```

เริ่มรายการชื่อวันแบบย่อภาษาอังกฤษ

**บรรทัด 31–37**

```ts
  "Sun.",
  "Mon.",
  "Tue.",
  "Wed.",
  "Thu.",
  "Fri.",
  "Sat.",
```

Sun. ถึง Sat. (เริ่มจากวันอาทิตย์)

**บรรทัด 38**

```ts
];
```

ปิดรายการ
