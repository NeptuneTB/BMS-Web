import { Injectable, type ArgumentMetadata, type PipeTransform } from '@nestjs/common';

/** แปลง query page / pageSize / sort เป็นค่ามาตรฐาน */
@Injectable()
export class PaginationPipe implements PipeTransform {
  transform(value: unknown, metadata: ArgumentMetadata) {
    // TODO
    return value;
  }
}
