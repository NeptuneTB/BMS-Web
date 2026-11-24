/** เพิ่ม Request (หน้า My Request: Date / Device / Device Name / Service / Location / Description / ยืนยันอัตโนมัติ) */
export class CreateRecordDto {
  deviceId: string;
  date: string;
  service?: string;
  location?: string;
  description?: string;
  status?: string;
  autoConfirmHours?: number | null; // ยืนยันอัตโนมัติหลังส่งงานกี่ชั่วโมง (ไม่ส่ง / null = ปิด)
}
