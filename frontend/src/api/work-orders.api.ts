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
