/** Work Order (backend: โมดูล work-orders) — สถานะ / ความเร่งด่วนเป็นรหัส แปลงเป็นไทยที่นี่ */
import type { Attachment, AttachmentKind } from '../types/attachment'
import type { Assignee, WorkOrder, WorkOrderDetail, WorkOrderPriority, WorkOrderStatus } from '../types/work-order'
import { env } from '../config/env'
import { realBackendOnly } from './mock'
import { apiUrl, del, download, get, patch, post } from './client'
import { uploadTo } from './attachments.api'
import { statusToThai, woPriorityToCode, woPriorityToThai, woStatusToCode, woStatusToThai, type RecordStatusCode } from './status-codes'

const fromApi = <T extends WorkOrder>(w: T): T => ({ ...w, status: woStatusToThai(w.status), priority: woPriorityToThai(w.priority) })

/** URL เปิดไฟล์แนบของ Work Order */
export const workOrderAttachmentUrl = (id: string, attachmentId: string) => apiUrl(`/work-orders/${id}/attachments/${attachmentId}`)

export interface WorkOrderFilter {
  status?: WorkOrderStatus[]
  equipmentId?: string
  requestId?: string
  /** 'me' = งานของฉัน */
  assignedTo?: string
  q?: string
}

export async function listWorkOrders(f: WorkOrderFilter = {}): Promise<WorkOrder[]> {
  if (env.useMock) return realBackendOnly()
  const rows = await get<WorkOrder[]>('/work-orders', {
    status: f.status?.map(woStatusToCode).join(','),
    equipmentId: f.equipmentId,
    requestId: f.requestId,
    assignedTo: f.assignedTo,
    q: f.q,
  })
  return rows.map(fromApi)
}

export async function getWorkOrder(id: string): Promise<WorkOrderDetail> {
  if (env.useMock) return realBackendOnly()
  const w = fromApi(await get<WorkOrderDetail>(`/work-orders/${id}`))
  const url = (a: Attachment) => ({ ...a, url: workOrderAttachmentUrl(id, a.id) })
  return {
    ...w,
    request: w.request && { ...w.request, status: statusToThai(w.request.status as unknown as RecordStatusCode) },
    events: w.events.map((e) => ({
      ...e,
      fromStatus: e.fromStatus && woStatusToThai(e.fromStatus),
      toStatus: e.toStatus && woStatusToThai(e.toStatus),
    })),
    images: w.images.map(url),
    files: w.files.map(url),
  }
}

export interface WorkOrderInput {
  equipmentId: string
  requestId?: string
  title: string
  description?: string
  priority?: WorkOrderPriority
  dueDate?: string
  assignedToId?: string
}

/** เปิด Work Order — คืน { id, code } */
export async function createWorkOrder(data: WorkOrderInput): Promise<{ id: string; code: string }> {
  if (env.useMock) return realBackendOnly()
  return post('/work-orders', { ...data, priority: data.priority && woPriorityToCode(data.priority), dueDate: data.dueDate || undefined })
}

export async function updateWorkOrder(
  id: string,
  data: Partial<{ title: string; description: string; priority: WorkOrderPriority; dueDate: string | null }>,
): Promise<void> {
  if (env.useMock) return realBackendOnly()
  await patch(`/work-orders/${id}`, { ...data, priority: data.priority && woPriorityToCode(data.priority) })
}

export async function listAssignees(): Promise<Assignee[]> {
  if (env.useMock) return realBackendOnly()
  return get<Assignee[]>('/work-orders/assignees')
}

export async function assignWorkOrder(id: string, assignedToId: string): Promise<void> {
  if (env.useMock) return realBackendOnly()
  await post(`/work-orders/${id}/assign`, { assignedToId })
}

/** การเปลี่ยนสถานะ (ตรงกับ endpoint ของ backend) */
export type WorkOrderAction = 'start' | 'hold' | 'request-close' | 'approve-close' | 'reject-close' | 'close' | 'cancel'

export async function workOrderAction(id: string, action: WorkOrderAction, body: { note?: string; repairNotes?: string } = {}): Promise<void> {
  if (env.useMock) return realBackendOnly()
  await post(`/work-orders/${id}/${action}`, body)
}

/** บันทึกความคืบหน้า */
export async function addWorkOrderComment(id: string, note: string): Promise<void> {
  if (env.useMock) return realBackendOnly()
  await post(`/work-orders/${id}/comments`, { note })
}

export async function uploadWorkOrderAttachment(id: string, kind: AttachmentKind, file: File): Promise<void> {
  if (env.useMock) return realBackendOnly()
  await uploadTo(`/work-orders/${id}`, kind, file)
}

export async function deleteWorkOrderAttachment(id: string, attachmentId: string): Promise<void> {
  if (env.useMock) return realBackendOnly()
  await del(`/work-orders/${id}/attachments/${attachmentId}`)
}

export async function downloadWorkOrderAttachment(id: string, attachmentId: string): Promise<Blob | null> {
  if (env.useMock) return realBackendOnly()
  return download(`/work-orders/${id}/attachments/${attachmentId}`)
}
