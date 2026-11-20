type AddRequestFormProps = {
  onDone: () => void
}

/** ฟอร์มเพิ่ม Request: Date / Device / Device Name / Service / Location / Description */
export default function AddRequestForm(_props: AddRequestFormProps) {
  /** เปลี่ยนอุปกรณ์ -> เติม Location / ตัวเลือก Service */
  function onDeviceChange(deviceId: string) {
    // TODO
  }

  /** บันทึก */
  function handleSubmit(e: React.FormEvent) {
    // TODO
  }

  void [onDeviceChange, handleSubmit]
  return null
}
