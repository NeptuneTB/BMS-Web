/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   รวมบริการกลางที่ทุกหน้าต้องใช้ไว้ครอบแอป: ตัวจัดการโหลดข้อมูล (QueryProvider), ระบบล็อกอิน
 *   (AuthProvider) และกล่องข้อความแจ้งเตือนชั่วคราว (Toast)
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - app/providers/QueryProvider.tsx
 *   - components/ui/Toast.tsx
 *   - context/AuthContext.tsx
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - App.tsx
 * ── จบคู่มือไฟล์ ──
 */
import ToastHost from '../../components/ui/Toast'
import { AuthProvider } from '../../context/AuthContext'
import QueryProvider from './QueryProvider'

type AppProvidersProps = {
  children?: React.ReactNode
}

/** รวม provider ทั้งหมด: Query / Auth + กล่อง Toast */
export default function AppProviders({ children }: AppProvidersProps) {
  return (
    <QueryProvider>
      <AuthProvider>
        {children}
        <ToastHost />
      </AuthProvider>
    </QueryProvider>
  )
}
