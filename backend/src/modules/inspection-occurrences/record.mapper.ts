import { ymd } from '../../common/utils/date.util.ts';
import type {
  Attachment,
  Equipment as EquipmentRow,
  MaintenanceRequest,
  User,
} from '../../generated/prisma/client.ts';
import { toDevice } from '../equipment/equipment.repository.ts';
import type {
  AttachmentInfo,
  MaintenanceRecord,
  RecordSummary,
  SignatureBlock,
} from './entities/record.entity.ts';

/** แถว Request พร้อมข้อมูลที่ต้อง join */
export type RequestFull = MaintenanceRequest & {
  createdBy: Pick<User, 'username'>;
  attachments: Attachment[];
};
export type RequestWithDevice = MaintenanceRequest & { device: EquipmentRow };

/** include ของ Prisma สำหรับ RequestFull */
export const FULL_INCLUDE = {
  createdBy: { select: { username: true } },
  attachments: { orderBy: { createdAt: 'asc' } },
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
