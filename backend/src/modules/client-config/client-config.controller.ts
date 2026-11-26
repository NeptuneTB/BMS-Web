import { ApiTags } from '@nestjs/swagger';
import { Controller, Get } from '@nestjs/common';
import { IMAGE_EXTENSIONS } from '../../common/validators/file-type.validator.ts';
import { appConfig } from '../../config/app.config.ts';

/** ค่าตั้งที่หน้าเว็บต้องใช้ตรวจข้อมูลก่อนส่ง (อ่านจาก .env ของ backend ที่เดียว) — ต้องล็อกอิน */
@ApiTags('ระบบ')
@Controller('client-config')
export class ClientConfigController {
  @Get()
  get() {
    return {
      passwordMinLength: appConfig.passwordMinLength,
      maxUploadMb: appConfig.maxUploadMb,
      imageExtensions: IMAGE_EXTENSIONS,
      fileExtensions: appConfig.uploadFileExtensions,
    };
  }
}
