/** query มาตรฐานสำหรับรายการ */
export class PaginationDto {
  page?: number;
  pageSize?: number;
  sort?: string;
  order?: 'asc' | 'desc';
  q?: string;
}

/** response มาตรฐานสำหรับรายการ */
export interface Paginated<T> {
  data: T[];
  meta: { page: number; pageSize: number; total: number };
}
