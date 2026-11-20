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
