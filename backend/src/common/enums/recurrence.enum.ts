/** หน่วยของรอบตรวจ — ผู้สร้างเลือกตอนสร้าง Request; รอบถัดไปนับจากวันที่กำหนดไว้เสมอ (ไม่นับจากวันที่ตรวจเสร็จ) */
export const RecurrenceUnit = {
  Day: 'DAY',
  Week: 'WEEK',
  Month: 'MONTH',
  Year: 'YEAR',
} as const;
export type RecurrenceUnit = (typeof RecurrenceUnit)[keyof typeof RecurrenceUnit];
