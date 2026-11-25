import {
  Injectable,
  Logger,
  type OnApplicationShutdown,
  type OnApplicationBootstrap,
} from '@nestjs/common';
import { Queue, Worker, type Job } from 'bullmq';
import { QUEUES } from '../common/constants/queues.ts';
import { redisConfig } from '../config/redis.config.ts';
import { AutoConfirmService } from '../modules/inspection-occurrences/auto-confirm.service.ts';
import { NotificationGeneratorService } from '../modules/notifications/notification-generator.service.ts';

/** ชื่องานประจำใน queue QUEUES.inspectionScheduler */
export const JOBS = {
  autoConfirm: 'auto-confirm-pending-records',
  notificationScan: 'notification-scan-due',
} as const;
/** ยืนยันอัตโนมัติทุก 5 นาที */
const AUTO_CONFIRM_EVERY_MS = 5 * 60 * 1000;
/** ตรวจกำหนด (ใกล้ถึง / เลยกำหนด) ทุก 15 นาที */
const NOTIFICATION_SCAN_EVERY_MS = 15 * 60 * 1000;

/**
 * ตั้งเวลางานประจำผ่าน BullMQ Job Scheduler (Redis) — เวลาอ้างอิงจาก server ไม่ใช่ browser
 * ลงทะเบียนแบบ upsert: รัน Worker หลายตัวพร้อมกันก็มีงานประจำชุดเดียว และแต่ละรอบทำงานแค่ Worker เดียว
 */
@Injectable()
export class SchedulerService
  implements OnApplicationBootstrap, OnApplicationShutdown
{
  private readonly logger = new Logger('Scheduler');
  private queue?: Queue;
  private worker?: Worker;

  constructor(
    private readonly autoConfirm: AutoConfirmService,
    private readonly notifications: NotificationGeneratorService,
  ) {}

  async onApplicationBootstrap() {
    const connection = { ...redisConfig, maxRetriesPerRequest: null };
    this.queue = new Queue(QUEUES.inspectionScheduler, { connection });
    this.worker = new Worker(
      QUEUES.inspectionScheduler,
      (job) => this.handle(job),
      { connection, concurrency: 1 },
    );
    this.worker.on('failed', (job, err) =>
      this.logger.error(`งาน ${job?.name} ล้มเหลว: ${err.message}`),
    );
    await this.registerJobs();
    // ตรวจกำหนดหนึ่งรอบตอนเริ่ม (งานประจำที่ลงทะเบียนไว้แล้วจะรอถึงรอบถัดไป) — ซ้ำไม่ได้เพราะมี dedupe
    void this.notifications
      .scanDue()
      .catch((e) => this.logger.error(`ตรวจกำหนดไม่สำเร็จ: ${String(e)}`));
    this.logger.log('Worker พร้อมทำงาน');
  }

  async onApplicationShutdown() {
    await this.worker?.close();
    await this.queue?.close();
  }

  /** ลงทะเบียนงานประจำทั้งหมด */
  async registerJobs() {
    await this.queue!.upsertJobScheduler(
      JOBS.autoConfirm,
      { every: AUTO_CONFIRM_EVERY_MS },
      {
        name: JOBS.autoConfirm,
        opts: { removeOnComplete: 100, removeOnFail: 500 },
      },
    );
    await this.queue!.upsertJobScheduler(
      JOBS.notificationScan,
      { every: NOTIFICATION_SCAN_EVERY_MS },
      {
        name: JOBS.notificationScan,
        opts: { removeOnComplete: 100, removeOnFail: 500 },
      },
    );
  }

  /** แยกงานตามชื่อ */
  async handle(job: Job) {
    if (job.name === JOBS.autoConfirm) return this.autoConfirmPendingRecords();
    if (job.name === JOBS.notificationScan)
      return { created: await this.notifications.scanDue() };
    this.logger.warn(`ไม่รู้จักงาน ${job.name}`);
  }

  /** ยืนยันอัตโนมัติงานที่ รอการยืนยัน ครบเวลาที่ตั้งไว้ตอนสร้าง Request */
  async autoConfirmPendingRecords() {
    return { confirmed: await this.autoConfirm.confirmDue() };
  }

  // หมายเหตุ: รอบตรวจถัดไปไม่ใช้งานประจำ — สร้างจาก outbox event ตอนรอบก่อนปิด (outbox-dispatcher.service.ts)
}
