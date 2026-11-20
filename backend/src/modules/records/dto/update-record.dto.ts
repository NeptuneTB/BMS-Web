/** แก้ไขทีละส่วน (Request / Service Person / Customer / Inspection) */
export class UpdateRecordDto {
  date?: string;
  status?: string;
  service?: string;
  description?: string;
  location?: string;
  model?: string;
  sn?: string;
  servicePerson?: Record<string, string>;
  customer?: Record<string, string>;
  inspection?: Record<string, unknown>;
}

/** Duplicate เป็นรายการวันใหม่ */
export class DuplicateRecordDto {
  date: string;
}
