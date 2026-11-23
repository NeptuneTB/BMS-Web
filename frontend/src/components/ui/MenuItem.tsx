/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   รายการ 1 บรรทัดในเมนูเด้ง
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/detail/MoreMenu.tsx
 *   - components/layout/ProfileMenu.tsx
 *   - pages/manage/ManagePanel.tsx
 *   - pages/my-request/AddRequestForm.tsx
 * ── จบคู่มือไฟล์ ──
 */
type MenuItemProps = {
  label: React.ReactNode
  danger?: boolean
  disabled?: boolean
  className?: string
  onClick: () => void
}

/** รายการในเมนูป๊อปอัพ */
export default function MenuItem({ label, danger, disabled, className = '', onClick }: MenuItemProps) {
  return (
    <button type="button" className={`menu-item${danger ? ' danger' : ''} ${className}`.trim()} disabled={disabled} onClick={onClick}>
      {label}
    </button>
  )
}
