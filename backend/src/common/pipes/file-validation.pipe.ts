import { Injectable, type ArgumentMetadata, type PipeTransform } from '@nestjs/common';

/** ตรวจไฟล์อัปโหลด: ขนาด / นามสกุล / MIME / file signature */
@Injectable()
export class FileValidationPipe implements PipeTransform {
  transform(value: unknown, metadata: ArgumentMetadata) {
    // TODO
    return value;
  }
}
