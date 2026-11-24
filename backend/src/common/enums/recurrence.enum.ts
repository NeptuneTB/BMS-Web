/** ชนิดรอบตรวจ — ผู้สร้างเลือกเองต่อแผน; รอบถัดไปนับจากวันที่กำหนดไว้เสมอ (ไม่นับจากวันที่ตรวจเสร็จ) */
export enum RecurrenceType {
  EveryNDays = 'EVERY_N_DAYS',
  Weekly = 'WEEKLY',
  Monthly = 'MONTHLY',
  Yearly = 'YEARLY',
  Custom = 'CUSTOM',
}
