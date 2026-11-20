/** รายการแจ้งเตือน (คำนวณจากงานที่ใกล้ถึง/เลยกำหนด) */
export interface NotificationItem {
  recordId: string;
  deviceId: string;
  date: string;
  diff: number; // จำนวนวันจากวันนี้ (ลบ = เลยกำหนด)
  urgent: boolean; // <= 7 วัน
}
