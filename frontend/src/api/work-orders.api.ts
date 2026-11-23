/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ฟังก์ชันเรื่องงานซ่อม (Work Order): รายการ แจ้งซ่อม เปลี่ยนสถานะ มอบหมาย ขอปิดงาน และให้ Admin
 *   อนุมัติ — ยังเป็น TODO ทั้งหมด
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
/** รายการ */
export function listWorkOrders(query?: unknown) {
  // TODO
}

/** รายละเอียด */
export function getWorkOrder(id: string) {
  // TODO
}

/** แจ้งซ่อม */
export function createWorkOrder(data: unknown) {
  // TODO
}

/** เปลี่ยนสถานะ */
export function changeWorkOrderStatus(id: string, to: string, note?: string) {
  // TODO
}

/** มอบหมาย */
export function assignWorkOrder(id: string, userId: string) {
  // TODO
}

/** บันทึกซ่อม */
export function addWorkOrderNote(id: string, note: string) {
  // TODO
}

/** ประวัติซ่อม */
export function getRepairHistory(equipmentId: string) {
  // TODO
}

/** ขอปิดงาน (สถานะเป็น รออนุมัติปิดงาน) */
export function requestCloseWorkOrder(id: string, note?: string) {
  // TODO: POST /work-orders/:id/close-request
}

/** Admin อนุมัติ / ไม่อนุมัติ การปิดงาน */
export function decideCloseWorkOrder(id: string, approve: boolean, note?: string) {
  // TODO: POST /work-orders/:id/close/approve | /reject
}
