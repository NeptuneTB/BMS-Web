/** โครงรายงานกลาง — ตัวสร้างข้อมูล (reports.service) สร้างครั้งเดียว แล้ว render เป็น PDF หรือ Excel */
export interface ReportColumn {
  header: string;
  width: number;
}

export interface ReportSection {
  title: string;
  columns: ReportColumn[];
  rows: string[][];
  empty?: string;
}

export interface Report {
  title: string;
  meta: [label: string, value: string][];
  summary: [label: string, value: string][];
  sections: ReportSection[];
  fileName: string;
  generatedAt: Date;
  generatedBy: string;
}

export type ReportFormat = 'pdf' | 'xlsx';
