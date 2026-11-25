import {
  Injectable,
  Logger,
  type OnApplicationBootstrap,
  type OnApplicationShutdown,
} from '@nestjs/common';
import { Queue, Worker, type Job } from 'bullmq';
import { QUEUES } from '../common/constants/queues.ts';
import { redisConfig } from '../config/redis.config.ts';
import { RecurrenceService } from '../modules/inspection-occurrences/recurrence.service.ts';
import { NotificationGeneratorService } from '../modules/notifications/notification-generator.service.ts';
import type {
  OutboxEventType,
  OutboxPayloads,
} from '../modules/outbox/outbox.events.ts';
import { OutboxService } from '../modules/outbox/outbox.service.ts';

/** ดึง outbox ทุกกี่มิลลิวินาที */
const POLL_MS = 2000;
/** processor ลองใหม่กี่ครั้ง (เว้นนานขึ้นเรื่อย ๆ) ก่อนถือว่าล้มเหลว */
const JOB_ATTEMPTS = 5;

type OutboxJob = { eventId: string; payload: unknown };

/**
 * Outbox dispatcher + processor (architecture 8.4)
 * 1. อ่าน outbox_events ที่ยังไม่ส่ง (FOR UPDATE SKIP LOCKED) → ส่งเข้า BullMQ (jobId = outbox-<id> กันส่งซ้ำ)
 * 2. processor ทำงานตามชนิด event — ทุก handler ทำซ้ำได้โดยไม่เกิดผลซ้ำ (idempotent)
 * 3. ส่งเข้าคิวไม่สำเร็จ → คืนเป็น PENDING แล้วลองใหม่ / processor ล้มจนครบจำนวนครั้ง → FAILED (ดูได้ในตาราง)
 */
@Injectable()
export class OutboxDispatcherService
  implements OnApplicationBootstrap, OnApplicationShutdown
{
  private readonly logger = new Logger('Outbox');
  private queue?: Queue;
  private worker?: Worker;
  private timer?: NodeJS.Timeout;
  private running = false;
  private stopped = false;

  constructor(
    private readonly outbox: OutboxService,
    private readonly notifications: NotificationGeneratorService,
    private readonly recurrence: RecurrenceService,
  ) {}

  onApplicationBootstrap() {
    const connection = { ...redisConfig, maxRetriesPerRequest: null };
    this.queue = new Queue(QUEUES.outbox, { connection });
    this.worker = new Worker<OutboxJob>(
      QUEUES.outbox,
      (job) => this.process(job),
      { connection, concurrency: 5 },
    );
    this.worker.on('failed', (job, err) => {
      if (!job) return;
      this.logger.error(`event ${job.data.eventId} (${job.name}) ล้มเหลว: ${err.message}`);
      if (job.attemptsMade >= JOB_ATTEMPTS)
        void this.outbox
          .markProcessFailed(BigInt(job.data.eventId), err.message)
          .catch(() => undefined);
    });
    this.schedule();
  }

  async onApplicationShutdown() {
    this.stopped = true;
    clearTimeout(this.timer);
    await this.worker?.close();
    await this.queue?.close();
  }

  private schedule() {
    if (this.stopped) return;
    this.timer = setTimeout(() => {
      void this.tick().finally(() => this.schedule());
    }, POLL_MS);
  }

  /** รอบการทำงาน 1 ครั้ง — คืนจำนวนที่ส่งเข้าคิว */
  async tick() {
    if (this.running || !this.queue) return 0;
    this.running = true;
    let sent = 0;
    try {
      for (const e of await this.outbox.claim()) {
        try {
          await this.queue.add(
            e.type,
            { eventId: String(e.id), payload: e.payload },
            {
              jobId: `outbox-${e.id}`,
              attempts: JOB_ATTEMPTS,
              backoff: { type: 'exponential', delay: 5000 },
              removeOnComplete: 1000,
              removeOnFail: 5000,
            },
          );
          sent++;
        } catch (err) {
          await this.outbox.markDispatchFailed(e, String(err));
        }
      }
    } catch (err) {
      this.logger.error(`อ่าน outbox ไม่สำเร็จ: ${String(err)}`);
    } finally {
      this.running = false;
    }
    return sent;
  }

  /** ทำงานตามชนิด event */
  async process(job: Job<OutboxJob>) {
    const id = job.data.eventId;
    const type = job.name as OutboxEventType;
    const p = job.data.payload as OutboxPayloads[typeof type];
    switch (type) {
      case 'request.submitted':
        return this.notifications.onRequestSubmitted(
          id,
          p as OutboxPayloads['request.submitted'],
        );
      case 'request.round-closed':
        return this.recurrence.createNextRound(
          (p as OutboxPayloads['request.round-closed']).requestId,
        );
      case 'schedule-change.requested':
      case 'schedule-change.reviewed':
        return this.notifications.onScheduleChange(
          id,
          (p as { changeId: string }).changeId,
          type === 'schedule-change.requested' ? 'requested' : 'reviewed',
        );
      case 'work-order.assigned':
        return this.notifications.onWorkOrder(
          id,
          (p as { workOrderId: string }).workOrderId,
          'assigned',
        );
      case 'work-order.close-requested':
        return this.notifications.onWorkOrder(
          id,
          (p as { workOrderId: string }).workOrderId,
          'close-requested',
        );
      case 'work-order.reviewed': {
        const r = p as OutboxPayloads['work-order.reviewed'];
        return this.notifications.onWorkOrder(id, r.workOrderId, 'reviewed', r.result);
      }
      default:
        throw new Error(`ไม่รู้จัก event ${String(type)}`);
    }
  }
}
