type NotificationBellProps = {
  scope: { deviceId?: string; cat?: string }
}

/** กระดิ่งแจ้งเตือน (เฉพาะอุปกรณ์ที่เลือก / ทั้งหมวด) */
export default function NotificationBell(_props: NotificationBellProps) {
  /** โหลดรายการแจ้งเตือนใหม่ */
  function refreshBell() {
    // TODO
  }

  /** เปิดรายการจากแจ้งเตือน */
  function openRecord(recordId: string) {
    // TODO
  }

  void [refreshBell, openRecord]
  return null
}
