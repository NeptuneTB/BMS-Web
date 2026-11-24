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
