import { Injectable, type ArgumentMetadata, type PipeTransform } from '@nestjs/common';

/** แปลง from / to เป็นช่วงวันที่ (UTC) */
@Injectable()
export class ParseDateRangePipe implements PipeTransform {
  transform(value: unknown, metadata: ArgumentMetadata) {
    // TODO
    return value;
  }
}
