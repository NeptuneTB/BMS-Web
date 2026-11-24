import { useContext } from 'react'
import { AuthContext } from '../context/auth-context'

/** ใช้ AuthContext */
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth ต้องอยู่ภายใน <AuthProvider>')
  return ctx
}
