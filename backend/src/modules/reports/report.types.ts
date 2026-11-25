/** โครงรายงานกลาง — ตัวสร้างข้อมูล (reports.service) สร้างครั้งเดียว แล้ว render เป็น PDF หรือ Excel */
export interface ReportColumn {
  header: string;
  /** ความกว้างสัมพัทธ์ (PDF แบ่งตามสัดส่วน, Excel = จำนวนตัวอักษรโดยประมาณ) */
  width: number;
}

export interface ReportSection {
  title: string;
  columns: ReportColumn[];
  rows: string[][];
  /** ข้อความเมื่อไม่มีแถว */
  empty?: string;
}

export interface Report {
  /** ชื่อรายงาน (หัวกระดาษ / ชื่อ sheet แรก) */
  title: string;
  /** ข้อมูลประกอบ เช่น ช่วงเวลา / อุปกรณ์ */
  meta: [label: string, value: string][];
  /** ตัวเลขสรุป */
  summary: [label: string, value: string][];
  sections: ReportSection[];
  /** ชื่อไฟล์ (ไม่มีนามสกุล) */
  fileName: string;
  generatedAt: Date;
  generatedBy: string;
}

export type ReportFormat = 'pdf' | 'xlsx';
