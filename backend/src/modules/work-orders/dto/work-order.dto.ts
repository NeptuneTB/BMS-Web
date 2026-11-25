import { Transform } from 'class-transformer';
import {
  IsIn,
  IsOptional,
  IsString,
  IsUUID,
  Matches,
  MaxLength,
  MinLength,
  ValidateIf,
} from 'class-validator';
import {
  WorkOrderPriority,
  WorkOrderStatus,
} from '../../../common/enums/work-order-status.enum.ts';
import { YMD_RE } from '../../inspection-occurrences/dto/create-record.dto.ts';

const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;
const PRIORITIES = Object.values(WorkOrderPriority);

/** เปิด Work Order */
export class CreateWorkOrderDto {
  @IsString() @MaxLength(50) equipmentId: string;
  /** Request ที่พบปัญหา (ถ้ามี) */
  @IsOptional() @IsUUID() requestId?: string;
  @Transform(trim)
  @IsString()
  @MinLength(1, { message: 'กรุณาระบุหัวข้อ' })
  @MaxLength(200)
  title: string;
  @IsOptional() @Transform(trim) @IsString() @MaxLength(5000) description?: string;
  @IsOptional()
  @IsIn(PRIORITIES, { message: 'ความเร่งด่วนไม่ถูกต้อง' })
  priority?: WorkOrderPriority;
  @IsOptional()
  @Matches(YMD_RE, { message: 'กำหนดเสร็จต้องเป็นรูปแบบ YYYY-MM-DD' })
  dueDate?: string;
  /** มอบหมายทันที (ต้องมีสิทธิ์จัดการ Work Order) */
  @IsOptional() @IsUUID() assignedToId?: string;
}

/** แก้ไขรายละเอียด */
export class UpdateWorkOrderDto {
  @IsOptional()
  @Transform(trim)
  @IsString()
  @MinLength(1, { message: 'กรุณาระบุหัวข้อ' })
  @MaxLength(200)
  title?: string;
  @IsOptional() @Transform(trim) @IsString() @MaxLength(5000) description?: string;
  @IsOptional()
  @IsIn(PRIORITIES, { message: 'ความเร่งด่วนไม่ถูกต้อง' })
  priority?: WorkOrderPriority;
  /** null = ไม่มีกำหนด */
  @IsOptional()
  @ValidateIf((_o, v) => v !== null)
  @Matches(YMD_RE, { message: 'กำหนดเสร็จต้องเป็นรูปแบบ YYYY-MM-DD' })
  dueDate?: string | null;
}

export class AssignWorkOrderDto {
  @IsUUID() assignedToId: string;
}

/** หมายเหตุประกอบการเปลี่ยนสถานะ */
export class WorkOrderNoteDto {
  @IsOptional() @Transform(trim) @IsString() @MaxLength(2000) note?: string;
}

/** ขอปิดงาน / ปิดงาน: ผลการซ่อม */
export class CloseWorkOrderDto {
  @Transform(trim)
  @IsString()
  @MinLength(1, { message: 'กรุณากรอกผลการซ่อม' })
  @MaxLength(5000)
  repairNotes: string;
}

/** ตัวกรองรายการ */
export class WorkOrderFilterDto {
  /** คั่นด้วย , เช่น OPEN,ASSIGNED */
  @IsOptional() @IsString() @MaxLength(200) status?: string;
  @IsOptional() @IsString() @MaxLength(50) equipmentId?: string;
  @IsOptional() @IsUUID() requestId?: string;
  /** 'me' = งานที่ได้รับมอบหมายให้ตัวเอง */
  @IsOptional() @IsString() @MaxLength(50) assignedTo?: string;
  @IsOptional() @Transform(trim) @IsString() @MaxLength(100) q?: string;
}

export const WORK_ORDER_STATUSES = Object.values(WorkOrderStatus);
