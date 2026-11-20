/** แถวใน outbox_events */
export interface OutboxEvent {
  id: string;
  type: string;
  payload: unknown;
  idempotencyKey: string;
  status: 'PENDING' | 'DISPATCHED' | 'FAILED';
  attempts: number;
  lastError?: string;
  createdAt: Date;
  dispatchedAt?: Date;
}
