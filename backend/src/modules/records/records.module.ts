import { Module } from '@nestjs/common';
import { RecordsController } from './records.controller.js';
import { MyRequestsController } from './my-requests.controller.js';
import { RecordsService } from './records.service.js';

@Module({
  controllers: [RecordsController, MyRequestsController],
  providers: [RecordsService],
  exports: [RecordsService],
})
export class RecordsModule {}
