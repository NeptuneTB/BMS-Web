import { Global, Module } from '@nestjs/common';
import { AuditLogsService } from './audit-logs.service.ts';

/** บันทึกการใช้งาน — ใช้ได้ทุกโมดูล (หน้าค้นหา audit log ยังไม่ได้ออกแบบ จึงยังไม่มี controller) */
@Global()
@Module({
  providers: [AuditLogsService],
  exports: [AuditLogsService],
})
export class AuditLogsModule {}
