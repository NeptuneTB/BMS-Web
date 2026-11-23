/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ข้อความกลางกล่องเมื่อไม่มีข้อมูลหรือกำลังโหลด
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/detail/DetailPanel.tsx
 *   - pages/manage/ManagePanel.tsx
 * ── จบคู่มือไฟล์ ──
 */
type EmptyStateProps = {
  message?: string
  children?: React.ReactNode
}

/** สถานะไม่มีข้อมูล */
export default function EmptyState({ message = 'ไม่มีข้อมูล', children }: EmptyStateProps) {
  return (
    <div className="empty">
      <p>{message}</p>
      {children}
    </div>
  )
}
