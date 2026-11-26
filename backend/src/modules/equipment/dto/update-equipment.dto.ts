import {
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { EQUIPMENT_LIMITS as L, SN_RE } from '@bms/shared';
import { Transform } from 'class-transformer';

const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

/**
 * แก้ไขรายละเอียดอุปกรณ์ — แก้ได้แค่ Model / S/N / ตำแหน่ง (รหัส / ชื่อ / หมวด ล็อกไว้)
 * ขีดจำกัดใช้ค่าเดียวกับหน้าเว็บ (EQUIPMENT_LIMITS ใน @bms/shared)
 */
export class UpdateEquipmentDto {
  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(L.model, { message: `Model ไม่เกิน ${L.model} ตัวอักษร` })
  model?: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(L.sn, { message: `S/N ไม่เกิน ${L.sn} ตัวอักษร` })
  @Matches(SN_RE, { message: 'S/N ต้องไม่มีช่องว่าง' })
  sn?: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MinLength(1, { message: 'กรุณาระบุตำแหน่ง' })
  @MaxLength(L.location, {
    message: `ตำแหน่งไม่เกิน ${L.location} ตัวอักษร`,
  })
  location?: string;
}
