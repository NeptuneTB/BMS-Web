/** เพิ่ม Request (หน้า My Request: Date / Device / Device Name / Service / Location / Description) */
export class CreateRecordDto {
  deviceId: string;
  date: string;
  service?: string;
  location?: string;
  description?: string;
  status?: string;
}
