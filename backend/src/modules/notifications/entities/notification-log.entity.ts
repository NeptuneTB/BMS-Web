/** แถวใน notification_logs */
export interface NotificationLog {
  id: string;
  notificationId: string;
  channel: 'IN_APP' | 'EMAIL';
  status: 'SENT' | 'FAILED';
  attempt: number;
  error?: string;
  idempotencyKey: string;
  createdAt: Date;
}
