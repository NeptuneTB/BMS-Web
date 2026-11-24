/** แถวใน notification_logs */
export interface NotificationLog {
  id: string;
  notificationId: string;
  channel: 'IN_APP'; // แจ้งเตือนผ่านกระดิ่งบนเว็บเท่านั้น
  status: 'SENT' | 'FAILED';
  attempt: number;
  error?: string;
  idempotencyKey: string;
  createdAt: Date;
}
