import { IsString, MaxLength } from 'class-validator';

/** ข้อมูลเข้าสู่ระบบ */
export class LoginDto {
  @IsString() @MaxLength(100) username: string;
  @IsString() @MaxLength(128) password: string;
}
