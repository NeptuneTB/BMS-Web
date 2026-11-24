import { Body, Controller, Get, Post } from '@nestjs/common';
import { RecordsService } from './records.service.ts';
import { CreateRecordDto } from './dto/create-record.dto.ts';

/** หน้า My Request (เฉพาะ Admin / Super Admin) */
@Controller('my-requests')
export class MyRequestsController {
  constructor(private readonly service: RecordsService) {}

  /** Request ที่ตัวเองแจ้ง */
  @Get()
  findMine() {
    // TODO
  }

  /** แจ้ง Request ใหม่ */
  @Post()
  create(@Body() dto: CreateRecordDto) {
    // TODO
  }
}
