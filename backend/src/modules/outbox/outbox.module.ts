import { Global, Module } from '@nestjs/common';
import { OutboxService } from './outbox.service.ts';

/** Outbox — ใช้ได้ทุกโมดูล (global) ทั้งใน API และ Worker */
@Global()
@Module({
  providers: [OutboxService],
  exports: [OutboxService],
})
export class OutboxModule {}
