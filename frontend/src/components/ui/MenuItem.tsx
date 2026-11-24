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
