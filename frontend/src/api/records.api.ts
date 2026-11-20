/** รายการ All Requests */
export function listRecords(filter?: { deviceId?: string; cat?: string }) {
  // TODO
}

/** รายละเอียดรายการ */
export function getRecord(id: string) {
  // TODO
}

/** รายการที่ใกล้วันนี้ที่สุด */
export function getNearestRecord(deviceId: string) {
  // TODO
}

/** งานที่กำลังจะมาถึง (Home) */
export function getUpcoming() {
  // TODO
}

/** เพิ่มรายการ */
export function createRecord(data: unknown) {
  // TODO
}

/** Edit ทีละส่วน */
export function updateRecordSection(id: string, section: string, data: unknown) {
  // TODO
}

/** Duplicate */
export function duplicateRecord(id: string, date: string) {
  // TODO
}

/** Mark as Completed */
export function markCompleted(id: string) {
  // TODO
}

/** Export */
export function exportRecord(id: string, format: string) {
  // TODO
}

/** Delete */
export function deleteRecord(id: string) {
  // TODO
}
