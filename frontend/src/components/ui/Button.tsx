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
