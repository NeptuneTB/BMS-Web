type WorkOrderDetailProps = {
  workOrderId: string
}

/** รายละเอียด Work Order: tasks / notes / ไฟล์ / เปลี่ยนสถานะ */
export default function WorkOrderDetail(_props: WorkOrderDetailProps) {
  /** เปลี่ยนสถานะ */
  function changeStatus(to: string) {
    // TODO
  }

  /** มอบหมาย */
  function assign(userId: string) {
    // TODO
  }

  /** บันทึกการซ่อม */
  function addNote(note: string) {
    // TODO
  }

  /** ตรวจรับและปิดงาน */
  function verifyAndClose() {
    // TODO
  }

  void [changeStatus, assign, addNote, verifyAndClose]
  return null
}
