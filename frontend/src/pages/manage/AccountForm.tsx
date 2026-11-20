type AccountFormProps = {
  kind: import('../../types/account').Role
  accountId?: string
  onDone: () => void
}

/** ฟอร์มข้อมูลบัญชี (Username, ชื่อ, รหัสพนักงาน, ตำแหน่ง, บริษัท, ระดับ Admin) */
export default function AccountForm(_props: AccountFormProps) {
  /** บันทึก */
  function handleSubmit(e: React.FormEvent) {
    // TODO
  }

  void [handleSubmit]
  return null
}
