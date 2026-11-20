/** ชนิดรอบตรวจ */
export enum RecurrenceType {
  EveryNDays = 'EVERY_N_DAYS',
  Weekly = 'WEEKLY',
  Monthly = 'MONTHLY',
  Yearly = 'YEARLY',
  Custom = 'CUSTOM',
}

/** วิธีคำนวณรอบถัดไป */
export enum RecurrenceBasis {
  Fixed = 'FIXED', // ยึดวันตามแผนเดิม
  CompletionBased = 'COMPLETION_BASED', // นับจากวันที่ตรวจเสร็จ
}
