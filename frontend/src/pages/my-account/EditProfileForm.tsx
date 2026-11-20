type EditProfileFormProps = {
  onDone: () => void
}

/** ฟอร์ม Edit profile */
export default function EditProfileForm(_props: EditProfileFormProps) {
  /** เปลี่ยนรูปโปรไฟล์ */
  function handleAvatarChange(file: File) {
    // TODO
  }

  /** บันทึก */
  function handleSubmit(e: React.FormEvent) {
    // TODO
  }

  void [handleAvatarChange, handleSubmit]
  return null
}
