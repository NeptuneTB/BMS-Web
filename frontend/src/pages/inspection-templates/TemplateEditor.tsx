type TemplateEditorProps = {
  templateId: string
}

/** แก้หัวข้อ checklist (ลาก-เรียง / ชนิดคำตอบ) */
export default function TemplateEditor(_props: TemplateEditorProps) {
  /** เพิ่มหัวข้อ */
  function addItem() {
    // TODO
  }

  /** ลบหัวข้อ */
  function removeItem(itemId: string) {
    // TODO
  }

  /** เรียงลำดับ */
  function reorder(from: number, to: number) {
    // TODO
  }

  void [addItem, removeItem, reorder]
  return null
}
