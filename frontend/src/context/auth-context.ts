import { createContext } from 'react'
import type { User } from '../types/user'

export interface AuthState {
  user: User | null
  /** ตรวจสถานะล็อกอินครั้งแรกเสร็จแล้ว */
  ready: boolean
  login: (username: string, password: string) => Promise<void>
  logout: () => Promise<void>
  refresh: () => Promise<void>
}

export const AuthContext = createContext<AuthState | null>(null)
