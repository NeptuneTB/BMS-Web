/** รอบตรวจ */
export function listOccurrences(query?: unknown) {
  // TODO
}

/** รายละเอียด */
export function getOccurrence(id: string) {
  // TODO
}

/** มอบหมาย */
export function assignOccurrence(id: string, userId: string) {
  // TODO
}

/** เริ่มตรวจ */
export function startOccurrence(id: string) {
  // TODO
}

/** บันทึกผล */
export function saveResult(id: string, data: unknown) {
  // TODO
}

/** ปิดรอบ */
export function completeOccurrence(id: string) {
  // TODO
}

/** เลื่อน */
export function rescheduleOccurrence(id: string, date: string, reason: string) {
  // TODO
}

/** ข้าม */
export function skipOccurrence(id: string, reason: string) {
  // TODO
}
