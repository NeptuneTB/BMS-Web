type InspectionRunProps = {
  occurrenceId: string
}

/** หน้าบันทึกผลตรวจ: checklist / pass-fail-N/A / finding / รูป */
export default function InspectionRun(_props: InspectionRunProps) {
  /** เริ่มตรวจ */
  function start() {
    // TODO
  }

  /** บันทึกร่าง */
  function saveDraft() {
    // TODO
  }

  /** ปิดรอบตรวจ */
  function complete() {
    // TODO
  }

  /** สร้าง Work Order จาก finding */
  function createWorkOrder(findingId: string) {
    // TODO
  }

  void [start, saveDraft, complete, createWorkOrder]
  return null
}
