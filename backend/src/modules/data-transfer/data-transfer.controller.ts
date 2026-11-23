import { Controller, Get, Param, Post } from '@nestjs/common';
import { DataTransferService } from './data-transfer.service.ts';

/** Import / Export ข้อมูลหลัก (Excel / CSV) — /data-transfer */
@Controller('data-transfer')
export class DataTransferController {
  constructor(private readonly service: DataTransferService) {}

  /** Import */
  @Post('import/:kind')
  importData(@Param('kind') kind: string) {
    // TODO
  }

  /** ตรวจไฟล์ก่อน import */
  @Post('import/:kind/validate')
  validateImport(@Param('kind') kind: string) {
    // TODO
  }

  /** Export */
  @Get('export/:kind')
  exportMasterData(@Param('kind') kind: string) {
    // TODO
  }

  /** ไฟล์แม่แบบ */
  @Get('templates/:kind')
  downloadTemplate(@Param('kind') kind: string) {
    // TODO
  }
}
