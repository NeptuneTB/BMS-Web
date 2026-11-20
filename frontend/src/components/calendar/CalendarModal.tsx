type CalendarModalProps = {
  deviceId?: string
  open: boolean
  onClose: () => void
}

/** ปฏิทินป๊อปอัพ: ปฏิทินหลัก (ทุกอุปกรณ์) หรือของอุปกรณ์เดียว */
export default function CalendarModal(_props: CalendarModalProps) {
  /** เดือนก่อน */
  function prevMonth() {
    // TODO
  }

  /** เดือนถัดไป */
  function nextMonth() {
    // TODO
  }

  /** กลับเดือนนี้ */
  function goToday() {
    // TODO
  }

  /** คลิกช่องวันที่ -> ป๊อปอัพรายการวัน */
  function onDayClick(date: string) {
    // TODO
  }

  void [prevMonth, nextMonth, goToday, onDayClick]
  return null
}
