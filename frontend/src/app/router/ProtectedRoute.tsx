type ProtectedRouteProps = {
  permission?: string
  children?: React.ReactNode
}

/** กันหน้าที่ต้องล็อกอิน / ต้องมี permission (ซ่อนเพื่อ UX เท่านั้น backend ตรวจซ้ำ) */
export default function ProtectedRoute(_props: ProtectedRouteProps) {
  return null
}
