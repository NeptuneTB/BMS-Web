import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { AuthUser } from '../../common/auth/auth-user.ts';
import { isYmd, parseYmd, todayStr } from '../../common/utils/date.util.ts';
import { PrismaService } from '../../database/prisma.service.ts';
import { AuditLogsService } from '../audit-logs/audit-logs.service.ts';
import {
  CAT_LABEL,
  devLabel,
  fmtDate,
  fmtDateTime,
  MONTH_TH,
  PRIORITY_TH,
  RECORD_STATUS_TH,
  RECURRENCE_TH,
  WO_STATUS_TH,
} from './report.labels.ts';
import type { Report, ReportFormat, ReportSection } from './report.types.ts';
import { renderPdf } from './renderers/pdf.renderer.ts';
import { renderXlsx } from './renderers/xlsx.renderer.ts';

/** ดึงข้อมูลช่วงยาวสุดกี่วัน (รายงานประวัติอุปกรณ์) */
const MAX_RANGE_DAYS = 366 * 5;

const WO_INCLUDE = {
  equipment: true,
  assignedTo: { select: { username: true } },
} as const;

/**
 * ออกรายงาน (open-questions ข้อ 16: Export เป็นไฟล์เก็บไว้เปิดดู ไม่มี Template เฉพาะองค์กร)
 * 1. สรุปงานประจำเดือน — Request ทุกอุปกรณ์ที่วันที่อยู่ในเดือน + Work Order ที่เปิดในเดือน
 * 2. ประวัติบำรุงรักษาของอุปกรณ์ — Request + Work Order ของอุปกรณ์ในช่วงวันที่
 * แต่ละรายงานออกได้ทั้ง PDF และ Excel (.xlsx)
 */
@Injectable()
export class ReportsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditLogsService,
  ) {}

  async render(report: Report, format: ReportFormat, actor: AuthUser) {
    const body =
      format === 'pdf' ? await renderPdf(report) : await renderXlsx(report);
    await this.audit.record({
      actor: actor.username,
      action: 'report.export',
      entityType: 'report',
      entityId: report.fileName,
      detail: { format },
    });
    return {
      body,
      fileName: `${report.fileName}.${format}`,
      type:
        format === 'pdf'
          ? 'application/pdf'
          : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    };
  }

  /** สรุปงานประจำเดือน */
  async monthly(year: number, month: number, actor: AuthUser): Promise<Report> {
    if (
      !Number.isInteger(year) ||
      year < 2000 ||
      year > 2200 ||
      !Number.isInteger(month) ||
      month < 1 ||
      month > 12
    )
      throw new BadRequestException('ปี/เดือนไม่ถูกต้อง');
    const from = new Date(Date.UTC(year, month - 1, 1));
    const to = new Date(Date.UTC(year, month, 1));
    const [requests, workOrders] = await Promise.all([
      this.prisma.maintenanceRequest.findMany({
        where: { date: { gte: from, lt: to } },
        include: { device: true },
        orderBy: [{ date: 'asc' }, { createdAt: 'asc' }],
      }),
      this.prisma.workOrder.findMany({
        where: { createdAt: { gte: from, lt: to } },
        include: WO_INCLUDE,
        orderBy: { createdAt: 'asc' },
      }),
    ]);
    const label = `${MONTH_TH[month - 1]} ${year}`;
    const count = (s: string) => requests.filter((r) => r.status === s).length;
    return {
      title: `รายงานสรุปงานประจำเดือน ${label}`,
      meta: [['ช่วงเวลา', `${fmtDate(from)} ถึง ${fmtDate(new Date(to.getTime() - 86400000))}`]],
      summary: [
        ['Request ทั้งหมด', String(requests.length)],
        ...Object.entries(RECORD_STATUS_TH)
          .map(([k, v]): [string, string] => [v, String(count(k))])
          .filter(([, n]) => n !== '0'),
        ['Work Order ที่เปิดในเดือน', String(workOrders.length)],
      ],
      sections: [
        {
          title: 'Request / งานตรวจ',
          columns: [
            { header: 'ลำดับ', width: 6 },
            { header: 'วันที่', width: 11 },
            { header: 'หมวด', width: 12 },
            { header: 'อุปกรณ์', width: 28 },
            { header: 'Service', width: 24 },
            { header: 'ตำแหน่ง', width: 20 },
            { header: 'สถานะ', width: 14 },
            { header: 'ยืนยันโดย', width: 14 },
            { header: 'รอบตรวจ', width: 12 },
          ],
          rows: requests.map((r, i) => [
            String(i + 1),
            fmtDate(r.date),
            CAT_LABEL[r.device.cat] ?? r.device.cat,
            devLabel(r.device),
            r.service,
            r.location,
            RECORD_STATUS_TH[r.status] ?? r.status,
            r.confirmedBy === 'auto' ? 'ระบบ (อัตโนมัติ)' : (r.confirmedBy ?? ''),
            r.recurrenceUnit
              ? `ทุก ${r.recurrenceInterval} ${RECURRENCE_TH[r.recurrenceUnit]}`
              : '',
          ]),
          empty: 'ไม่มี Request ในเดือนนี้',
        },
        this.workOrderSection('Work Order ที่เปิดในเดือน', workOrders, true),
      ],
      fileName: `BMS-monthly-${year}-${String(month).padStart(2, '0')}`,
      generatedAt: new Date(),
      generatedBy: actor.username,
    };
  }

  /** ประวัติบำรุงรักษาของอุปกรณ์ในช่วงวันที่ (ไม่ระบุ = ย้อนหลัง 1 ปีถึงวันนี้) */
  async equipmentHistory(
    deviceId: string,
    fromStr: string | undefined,
    toStr: string | undefined,
    actor: AuthUser,
  ): Promise<Report> {
    const today = todayStr();
    const toS = toStr || today;
    const fromS =
      fromStr ||
      `${Number(toS.slice(0, 4)) - 1}${toS.slice(4)}`.replace('-02-29', '-02-28');
    if (!isYmd(fromS) || !isYmd(toS))
      throw new BadRequestException('วันที่ต้องเป็นรูปแบบ YYYY-MM-DD');
    const from = parseYmd(fromS);
    const to = parseYmd(toS);
    if (from > to) throw new BadRequestException('วันเริ่มต้องไม่เกินวันสิ้นสุด');
    if ((to.getTime() - from.getTime()) / 86400000 > MAX_RANGE_DAYS)
      throw new BadRequestException('ช่วงวันที่ยาวเกิน 5 ปี');
    const device = await this.prisma.equipment.findUnique({
      where: { id: deviceId },
    });
    if (!device) throw new NotFoundException('ไม่พบอุปกรณ์');
    const toEnd = new Date(to.getTime() + 86400000);
    const [requests, workOrders] = await Promise.all([
      this.prisma.maintenanceRequest.findMany({
        where: { deviceId, date: { gte: from, lte: to } },
        include: {
          createdBy: { select: { username: true } },
          _count: { select: { attachments: true } },
        },
        orderBy: [{ date: 'asc' }, { createdAt: 'asc' }],
      }),
      this.prisma.workOrder.findMany({
        where: { equipmentId: deviceId, createdAt: { gte: from, lt: toEnd } },
        include: WO_INCLUDE,
        orderBy: { createdAt: 'asc' },
      }),
    ]);
    const sig = (v: unknown) => {
      const p = (v ?? {}) as { name?: string; company?: string };
      return [p.name, p.company].filter(Boolean).join(' / ');
    };
    return {
      title: `รายงานประวัติบำรุงรักษา — ${devLabel(device)}`,
      meta: [
        ['อุปกรณ์', `${CAT_LABEL[device.cat] ?? device.cat} · ${devLabel(device)} (${device.id})`],
        ...(device.hasDetail
          ? ([
              ['Model', device.model || '-'],
              ['S/N', device.sn || '-'],
            ] as [string, string][])
          : []),
        ['ตำแหน่ง', device.location],
        ['ช่วงเวลา', `${fmtDate(from)} ถึง ${fmtDate(to)}`],
      ],
      summary: [
        ['Request', String(requests.length)],
        ['เสร็จสิ้น', String(requests.filter((r) => r.status === 'COMPLETED').length)],
        ['ข้ามรอบ', String(requests.filter((r) => r.status === 'SKIPPED').length)],
        ['Work Order', String(workOrders.length)],
      ],
      sections: [
        {
          title: 'ประวัติการตรวจ / บำรุงรักษา',
          columns: [
            { header: 'วันที่', width: 11 },
            { header: 'Service', width: 22 },
            { header: 'รายละเอียด', width: 34 },
            { header: 'สถานะ', width: 13 },
            { header: 'ผู้ให้บริการ', width: 20 },
            { header: 'ยืนยันโดย / เมื่อ', width: 20 },
            { header: 'ไฟล์แนบ', width: 8 },
          ],
          rows: requests.map((r) => [
            fmtDate(r.date),
            r.service,
            r.description,
            RECORD_STATUS_TH[r.status] ?? r.status,
            sig(r.servicePerson),
            r.confirmedBy
              ? `${r.confirmedBy === 'auto' ? 'ระบบ' : r.confirmedBy} ${fmtDateTime(r.confirmedAt)}`
              : '',
            String(r._count.attachments),
          ]),
          empty: 'ไม่มีประวัติการตรวจในช่วงนี้',
        },
        this.workOrderSection('ประวัติการซ่อม (Work Order)', workOrders, false),
      ],
      fileName: `BMS-equipment-${device.id}-${fromS}-${toS}`,
      generatedAt: new Date(),
      generatedBy: actor.username,
    };
  }

  private workOrderSection(
    title: string,
    rows: {
      code: string;
      createdAt: Date;
      equipment: { name: string; tag: string | null };
      title: string;
      priority: string;
      status: string;
      assignedTo: { username: string } | null;
      repairNotes: string;
      closedAt: Date | null;
    }[],
    withEquipment: boolean,
  ): ReportSection {
    return {
      title,
      columns: [
        { header: 'เลขที่', width: 13 },
        { header: 'วันที่เปิด', width: 11 },
        ...(withEquipment ? [{ header: 'อุปกรณ์', width: 22 }] : []),
        { header: 'หัวข้อ', width: 24 },
        { header: 'ความเร่งด่วน', width: 12 },
        { header: 'สถานะ', width: 14 },
        { header: 'ผู้รับผิดชอบ', width: 12 },
        { header: 'ผลการซ่อม', width: 28 },
        { header: 'ปิดงานเมื่อ', width: 12 },
      ],
      rows: rows.map((w) => [
        w.code,
        fmtDate(w.createdAt),
        ...(withEquipment ? [devLabel(w.equipment)] : []),
        w.title,
        PRIORITY_TH[w.priority] ?? w.priority,
        WO_STATUS_TH[w.status] ?? w.status,
        w.assignedTo?.username ?? '',
        w.repairNotes,
        fmtDate(w.closedAt),
      ]),
      empty: 'ไม่มี Work Order',
    };
  }
}
