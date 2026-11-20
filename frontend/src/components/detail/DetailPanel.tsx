type DetailPanelProps = {
  deviceId: string
  recordId?: string
  onClose: () => void
}

/** หน้ารายละเอียดอุปกรณ์: Request -> Service Person -> Customer -> (Inspection) -> Report */
export default function DetailPanel(_props: DetailPanelProps) {
  /** โหลดรายการ */
  function loadRecord(recordId: string) {
    // TODO
  }

  /** เปิดปฏิทินของอุปกรณ์นี้ */
  function openDeviceCalendar() {
    // TODO
  }

  /** บันทึกส่วนที่แก้ไข */
  function saveSection(section: string, data: unknown) {
    // TODO
  }

  void [loadRecord, openDeviceCalendar, saveSection]
  return null
}
