import { Transform } from 'class-transformer';
import {
  IsBoolean,
  IsIn,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';
import { Role } from '../../../common/enums/role.enum.ts';
import { USERNAME_RE } from './create-user.dto.ts';

const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

/** แก้ไขบัญชี (Admin) — ส่งเฉพาะช่องที่เปลี่ยน */
export class UpdateUserDto {
  @IsOptional()
  @Transform(trim)
  @Matches(USERNAME_RE, { message: 'Username ไม่ถูกต้อง' })
  username?: string;
  @IsOptional()
  @IsIn(Object.values(Role), { message: 'บทบาทไม่ถูกต้อง' })
  role?: Role;
  @IsOptional() @Transform(trim) @IsString() @MaxLength(100) firstName?: string;
  @IsOptional() @Transform(trim) @IsString() @MaxLength(100) lastName?: string;
  @IsOptional() @Transform(trim) @IsString() @MaxLength(50) empId?: string;
  @IsOptional() @Transform(trim) @IsString() @MaxLength(100) jobTitle?: string;
  @IsOptional() @Transform(trim) @IsString() @MaxLength(150) company?: string;
  @IsOptional() @IsBoolean() active?: boolean;
}

/** แก้ไขโปรไฟล์ตัวเอง (Edit profile) — ห้ามเปลี่ยน username / บทบาท / สถานะเอง */
export class UpdateProfileDto {
  @IsOptional() @Transform(trim) @IsString() @MaxLength(100) firstName?: string;
  @IsOptional() @Transform(trim) @IsString() @MaxLength(100) lastName?: string;
  @IsOptional() @Transform(trim) @IsString() @MaxLength(50) empId?: string;
  @IsOptional() @Transform(trim) @IsString() @MaxLength(100) jobTitle?: string;
}
