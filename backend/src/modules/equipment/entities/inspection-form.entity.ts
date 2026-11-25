/** ชนิดช่องในฟอร์มตรวจสอบไฟฟ้า */
export type InspectionFieldKind =
  'status' | 'header' | 'options' | 'text' | 'ohm';

/** หัวข้อตรวจสอบ 1 แถว */
export interface InspectionField {
  k: string;
  label: string;
  kind: InspectionFieldKind;
  level?: number; // ย่อหน้า
  opts?: string[];
  other?: boolean; // มีช่อง "อื่น ๆ"
  cols?: number; // แสดงตัวเลือก 2 คอลัมน์
  installed?: boolean; // มีช่องติ๊ก "มีอุปกรณ์"
  otherText?: boolean; // มีช่องกรอกข้อความท้ายหัวข้อ
}
