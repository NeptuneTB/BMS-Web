import { ymd } from '../../common/utils/date.util.ts';
import type {
  Attachment,
  Equipment as EquipmentRow,
  MaintenanceRequest,
  ScheduleChangeRequest,
  User,
  WorkOrder,
} from '../../generated/prisma/client.ts';
import { toDevice } from '../equipment/equipment.repository.ts';
import type {
  AttachmentInfo,
  MaintenanceRecord,
  RecordSummary,
  ScheduleChangeInfo,
  SignatureBlock,
} from './entities/record.entity.ts';

/** แถว Request พร้อมข้อมูลที่ต้อง join */
export type ScheduleChangeRow = ScheduleChangeRequest & {
  requestedBy: Pick<User, 'username'>;
};
export type RequestFull = MaintenanceRequest & {
  createdBy: Pick<User, 'username'>;
  attachments: Attachment[];
  scheduleChanges: ScheduleChangeRow[];
  workOrders: Pick<WorkOrder, 'id' | 'code' | 'title' | 'status'>[];
};
export type RequestWithDevice = MaintenanceRequest & { device: EquipmentRow };

/** include ของ Prisma สำหรับ RequestFull */
export const FULL_INCLUDE = {
  createdBy: { select: { username: true } },
  attachments: { orderBy: { createdAt: 'asc' } },
  // คำขอเลื่อน / ข้ามรอบ ที่รออนุมัติ (มีได้ทีละ 1)
  scheduleChanges: {
    where: { status: 'PENDING' },
    include: { requestedBy: { select: { username: true } } },
    take: 1,
  },
  workOrders: {
    select: { id: true, code: true, title: true, status: true },
    orderBy: { createdAt: 'asc' },
  },
} as const;

const ms = (d: Date | null) => (d ? d.getTime() : null);
const emptySig = (): SignatureBlock => ({
  company: '',
  name: '',
  signature: '',
  date: '',
});

function sig(v: unknown): SignatureBlock {
  return v && typeof v === 'object'
    ? { ...emptySig(), ...(v as Partial<SignatureBlock>) }
    : emptySig();
}

function att(a: Attachment): AttachmentInfo {
  return {
    id: a.id,
    name: a.originalName,
    mime: a.mimeType,
    size: a.sizeBytes,
  };
}

/** แถว -> MaintenanceRecord (รูปแบบเดียวกับหน้าเว็บ) */
export function toRecord(r: RequestFull): MaintenanceRecord {
  return {
    id: r.id,
    deviceId: r.deviceId,
    date: ymd(r.date),
    status: r.status,
    service: r.service,
    description: r.description,
    location: r.location,
    servicePerson: sig(r.servicePerson),
    customer: sig(r.customer),
    inspection: (r.inspection as Record<string, unknown>) ?? {},
    images: r.attachments.filter((a) => a.kind === 'IMAGE').map(att),
    files: r.attachments.filter((a) => a.kind === 'FILE').map(att),
    createdBy: r.createdBy.username,
    createdAt: r.createdAt.getTime(),
    autoConfirmHours: r.autoConfirmHours,
    submittedAt: ms(r.submittedAt),
    confirmedBy: r.confirmedBy,
    confirmedAt: ms(r.confirmedAt),
    recurrence:
      r.recurrenceUnit && r.recurrenceInterval
        ? { unit: r.recurrenceUnit, interval: r.recurrenceInterval }
        : null,
    seriesSeq: r.seriesSeq,
    plannedDate: r.plannedDate ? ymd(r.plannedDate) : null,
    pendingChange: r.scheduleChanges[0]
      ? toScheduleChange(r.scheduleChanges[0])
      : null,
    workOrders: r.workOrders,
  };
}

/** แถวคำขอเลื่อน / ข้ามรอบ -> รูปแบบหน้าเว็บ */
export function toScheduleChange(c: ScheduleChangeRow): ScheduleChangeInfo {
  return {
    id: c.id,
    requestId: c.requestId,
    type: c.type,
    fromDate: ymd(c.fromDate),
    toDate: c.toDate ? ymd(c.toDate) : null,
    reason: c.reason,
    status: c.status,
    requestedBy: c.requestedBy.username,
    reviewedBy: c.reviewedBy,
    reviewedAt: ms(c.reviewedAt),
    reviewNote: c.reviewNote,
    createdAt: c.createdAt.getTime(),
  };
}

/** แถว (+อุปกรณ์) -> รายการแบบย่อ */
export function toSummary(r: RequestWithDevice): RecordSummary {
  return {
    id: r.id,
    date: ymd(r.date),
    status: r.status,
    service: r.service,
    location: r.location,
    device: toDevice(r.device),
  };
}

export { emptySig };
