/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   แถวตาราง 'ชื่อหัวข้อ : ค่า' ที่ใช้ซ้ำทั่วแผงรายละเอียด
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/detail/sections/PersonSection.tsx
 *   - components/detail/sections/RequestSection.tsx
 *   - pages/manage/ManagePanel.tsx
 * ── จบคู่มือไฟล์ ──
 */
type KvRowProps = {
  label: React.ReactNode
  children?: React.ReactNode
  /** tall = แถวสูง (Description), sigrow = แถวลายเซ็น */
  className?: string
}

/** แถว label (ช่องซ้ายเทา) : value (ช่องขวาขาว) ในตาราง .kv */
export default function KvRow({ label, children, className }: KvRowProps) {
  return (
    <tr className={className}>
      <th>{label}</th>
      <td>{children}</td>
    </tr>
  )
}
