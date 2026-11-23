import type { DeviceCategory, FormType } from '../../../common/enums/device-category.enum.ts';

/** อุปกรณ์ 1 ตัว (UPS 1, Battery 2, หม้อแปลง 1 ฯลฯ) */
export interface Equipment {
  id: string; // เช่น ups-1, elec-3
  cat: DeviceCategory;
  name: string;
  tag?: string; // ป้ายแยกชื่อซ้ำ เช่น FCU-01
  form: FormType;
  hasDetail: boolean; // มีแถว Model / S/N หรือไม่
  model: string;
  sn: string;
  location: string;
}
