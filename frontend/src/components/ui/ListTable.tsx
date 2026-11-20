type ListTableProps = {
  rows: import('../../types/record').MaintenanceRecord[]
  currentId?: string
  onRowClick: (id: string) => void
}

/** ตาราง All Requests (ID | Device) คลิกแถวเพื่อเปิดรายละเอียด */
export default function ListTable(_props: ListTableProps) {
  return null
}
