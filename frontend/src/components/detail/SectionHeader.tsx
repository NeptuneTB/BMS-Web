/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   หัวข้อของแต่ละส่วนในแผง พร้อมปุ่ม Edit / Save / Cancel (ซ่อนปุ่มถ้าไม่มีสิทธิ์แก้)
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - components/ui/Button.tsx
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/detail/sections/InspectionSection.tsx
 *   - components/detail/sections/PersonSection.tsx
 *   - components/detail/sections/ReportSection.tsx
 *   - components/detail/sections/RequestSection.tsx
 *   - pages/manage/ManagePanel.tsx
 * ── จบคู่มือไฟล์ ──
 */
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
