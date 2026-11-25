import { ymd } from '../../common/utils/date.util.ts';
import type {
  Equipment,
  User,
  WorkOrder,
  WorkOrderEvent,
} from '../../generated/prisma/client.ts';
import { toDevice } from '../equipment/equipment.repository.ts';

type Person = Pick<User, 'id' | 'username' | 'firstName' | 'lastName'>;
export type WorkOrderRow = WorkOrder & {
  equipment: Equipment;
  assignedTo: Person | null;
  createdBy: Person;
};

export const PERSON = {
  select: { id: true, username: true, firstName: true, lastName: true },
} as const;
export const LIST_INCLUDE = {
  equipment: true,
  assignedTo: PERSON,
  createdBy: PERSON,
} as const;

const person = (p: Person | null) =>
  p
    ? {
        id: p.id,
        username: p.username,
        name: `${p.firstName} ${p.lastName}`.trim() || p.username,
      }
    : null;

/** แถว -> รูปแบบหน้าเว็บ (สถานะ / ความเร่งด่วน เป็นรหัส หน้าเว็บแปลงเป็นไทย) */
export function toWorkOrder(w: WorkOrderRow) {
  return {
    id: w.id,
    code: w.code,
    equipmentId: w.equipmentId,
    equipment: toDevice(w.equipment),
    requestId: w.requestId,
    title: w.title,
    description: w.description,
    priority: w.priority,
    status: w.status,
    assignedTo: person(w.assignedTo),
    createdBy: person(w.createdBy)!,
    dueDate: w.dueDate ? ymd(w.dueDate) : null,
    repairNotes: w.repairNotes,
    closedBy: w.closedBy,
    closedAt: w.closedAt?.getTime() ?? null,
    createdAt: w.createdAt.getTime(),
    updatedAt: w.updatedAt.getTime(),
  };
}

export function toEvent(e: WorkOrderEvent) {
  return {
    id: String(e.id),
    actor: e.actor,
    action: e.action,
    fromStatus: e.fromStatus,
    toStatus: e.toStatus,
    note: e.note,
    createdAt: e.createdAt.getTime(),
  };
}
