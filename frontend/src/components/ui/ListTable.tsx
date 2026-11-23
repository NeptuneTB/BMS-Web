/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตารางรายการมาตรฐาน (หัวตาราง แถว ไฮไลต์แถวที่เลือก และข้อความตอนกำลังโหลด/ไม่มีข้อมูล)
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - pages/category/CategoryPage.tsx
 *   - pages/home/UpcomingList.tsx
 *   - pages/manage/ManageAccountsPage.tsx
 *   - pages/my-request/index.tsx
 * ── จบคู่มือไฟล์ ──
 */
export type ListColumn = { label: string; cls?: string }
export type ListRow = { key: string; cells: React.ReactNode[] }

type ListTableProps = {
  cols: ListColumn[]
  rows: ListRow[]
  /** แถวที่กำลังเปิดในแผงรายละเอียด (ไฮไลต์) */
  selectedKey?: string | null
  loading?: boolean
  onRowClick?: (key: string) => void
}

/** ตารางรายการแบบที่ออกแบบไว้ (เช่น ID | Device) คลิกแถวเพื่อเปิดรายละเอียด */
export default function ListTable({ cols, rows, selectedKey, loading, onRowClick }: ListTableProps) {
  return (
    <table className="list-table">
      <thead>
        <tr>
          {cols.map((c) => (
            <th key={c.label} className={c.cls}>
              {c.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.length ? (
          rows.map((r) => (
            <tr
              key={r.key}
              className={`row${selectedKey === r.key ? ' sel' : ''}`}
              tabIndex={0}
              onClick={() => onRowClick?.(r.key)}
              onKeyDown={(e) => e.key === 'Enter' && onRowClick?.(r.key)}
            >
              {r.cells.map((c, i) => (
                <td key={i} className={cols[i]?.cls}>
                  {c}
                </td>
              ))}
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={cols.length} className="empty-cell">
              {loading ? 'กำลังโหลด...' : 'ไม่มีข้อมูล'}
            </td>
          </tr>
        )}
      </tbody>
    </table>
  )
}
