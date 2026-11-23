import { Module } from '@nestjs/common';
import { RecordsController } from './records.controller.ts';
import { MyRequestsController } from './my-requests.controller.ts';
import { RecordsService } from './records.service.ts';

@Module({
  controllers: [RecordsController, MyRequestsController],
  providers: [RecordsService],
  exports: [RecordsService],
})
export class RecordsModule {}
