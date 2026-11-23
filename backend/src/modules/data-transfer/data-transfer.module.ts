import { Module } from '@nestjs/common';
import { DataTransferController } from './data-transfer.controller.ts';
import { DataTransferService } from './data-transfer.service.ts';

@Module({
  controllers: [DataTransferController],
  providers: [DataTransferService],
  exports: [DataTransferService],
})
export class DataTransferModule {}
