/** ชนิดช่องในฟอร์มตรวจสอบไฟฟ้า */
export type InspectionFieldKind = 'status' | 'header' | 'options' | 'text' | 'ohm';

/** หัวข้อตรวจสอบ 1 แถว */
export interface InspectionField {
  k: string;
  label: string;
  kind: InspectionFieldKind;
  level?: number; // ย่อหน้า
  opts?: string[];
  other?: boolean; // มีช่อง "อื่น ๆ"
  cols?: number;
}
