import { createContext } from 'react'
import type { Account } from '../types/account'

export interface AuthState {
  user: Account | null
  login: (username: string, password: string) => Promise<void>
  logout: () => Promise<void>
  refresh: () => Promise<void>
}

export const AuthContext = createContext<AuthState | null>(null)
