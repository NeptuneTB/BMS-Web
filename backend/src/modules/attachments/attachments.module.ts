import { Module } from '@nestjs/common';
import {
  AttachmentsController,
  WorkOrderAttachmentsController,
} from './attachments.controller.ts';
import { AttachmentsRepository } from './attachments.repository.ts';
import { AttachmentsService } from './attachments.service.ts';

@Module({
  controllers: [AttachmentsController, WorkOrderAttachmentsController],
  providers: [AttachmentsService, AttachmentsRepository],
  exports: [AttachmentsService],
})
export class AttachmentsModule {}
