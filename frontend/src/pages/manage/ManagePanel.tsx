type ManagePanelProps = {
  accountId: string
  onClose: () => void
}

/** แผงจัดการบัญชี: แก้ไข / ระงับ / รีเซ็ตรหัสผ่าน / ลบ */
export default function ManagePanel(_props: ManagePanelProps) {
  /** บันทึกการแก้ไข */
  function handleSave() {
    // TODO
  }

  /** ระงับ / เปิดใช้งาน */
  function handleToggleActive() {
    // TODO
  }

  /** รีเซ็ตรหัสผ่าน */
  function handleResetPassword() {
    // TODO
  }

  /** ลบบัญชี */
  function handleDelete() {
    // TODO
  }

  void [handleSave, handleToggleActive, handleResetPassword, handleDelete]
  return null
}
