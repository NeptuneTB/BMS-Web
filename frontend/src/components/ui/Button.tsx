/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ปุ่มมาตรฐานของเว็บ (มีไอคอนได้ และมีหลายสี เช่น ปุ่มหลัก / ปุ่มอันตราย)
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - components/ui/Icon.tsx
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/calendar/DayPopup.tsx
 *   - components/detail/DetailHeader.tsx
 *   - components/detail/DetailPanel.tsx
 *   - components/detail/DuplicateDialog.tsx
 *   - components/detail/SectionHeader.tsx
 *   - components/detail/report/DocCard.tsx
 *   - components/detail/report/ImageViewer.tsx
 *   - components/detail/sections/ReportSection.tsx
 *   - components/ui/ConfirmDialog.tsx
 *   - components/ui/SignaturePad.tsx
 *   - pages/home/index.tsx
 *   - pages/login/index.tsx
 *   - …และอีก 8 ไฟล์ (ดู docs/code-guide/file-map.md)
 * ── จบคู่มือไฟล์ ──
 */
import Icon, { type IconName } from './Icon'

type ButtonProps = {
  children?: React.ReactNode
  /** class เพิ่ม: primary | blue | danger | small (ใส่หลายตัวได้ เช่น "primary small") */
  variant?: string
  icon?: IconName
  iconSize?: number
  type?: 'button' | 'submit'
  disabled?: boolean
  title?: string
  className?: string
  onClick?: () => void
}

/** ปุ่มมาตรฐาน: icon + ข้อความ */
export default function Button({ children, variant = '', icon, iconSize = 18, type = 'button', disabled, title, className = '', onClick }: ButtonProps) {
  return (
    <button type={type} className={`btn ${variant} ${className}`.trim()} disabled={disabled} title={title} onClick={onClick}>
      {icon && <Icon name={icon} size={iconSize} />}
      {children != null && <span>{children}</span>}
    </button>
  )
}
