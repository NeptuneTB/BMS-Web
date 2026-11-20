import Button from '../ui/Button'

type SectionHeaderProps = {
  title: string
  /** มีสิทธิ์แก้ไข (ไม่มีสิทธิ์ = ไม่แสดงปุ่ม) */
  editable?: boolean
  editing?: boolean
  saving?: boolean
  onEdit?: () => void
  onSave?: () => void
  onCancel?: () => void
  /** ปุ่มอื่นเพิ่มเติม (เช่น + Image / + File) */
  extra?: React.ReactNode
}

/** หัวส่วน + ปุ่ม Edit / Save / Cancel */
export default function SectionHeader({ title, editable, editing, saving, onEdit, onSave, onCancel, extra }: SectionHeaderProps) {
  return (
    <div className="sec-head">
      <h2>{title}</h2>
      <div className="sec-actions">
        {extra}
        {editable &&
          (editing ? (
            <>
              <Button onClick={onCancel}>Cancel</Button>
              <Button variant="primary" icon="check" disabled={saving} onClick={onSave}>
                Save
              </Button>
            </>
          ) : (
            <Button icon="edit" onClick={onEdit}>
              Edit
            </Button>
          ))}
      </div>
    </div>
  )
}
