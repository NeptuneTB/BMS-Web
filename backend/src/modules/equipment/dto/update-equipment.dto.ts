import {
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { Transform } from 'class-transformer';

const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

/**
 * แก้ไขรายละเอียดอุปกรณ์ — แก้ได้แค่ Model / S/N / ตำแหน่ง (รหัส / ชื่อ / หมวด ล็อกไว้)
 * กฎเดียวกับ frontend/src/schemas/equipment.schema.ts
 */
export class UpdateEquipmentDto {
  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(100, { message: 'Model ไม่เกิน 100 ตัวอักษร' })
  model?: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(60, { message: 'S/N ไม่เกิน 60 ตัวอักษร' })
  @Matches(/^\S*$/, { message: 'S/N ต้องไม่มีช่องว่าง' })
  sn?: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MinLength(1, { message: 'กรุณาระบุตำแหน่ง' })
  @MaxLength(200, { message: 'ตำแหน่งไม่เกิน 200 ตัวอักษร' })
  location?: string;
}
