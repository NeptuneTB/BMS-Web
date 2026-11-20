export type Role = 'admin' | 'tech' | 'user'

/** บัญชีผู้ใช้ */
export interface Account {
  id: string
  username: string
  role: Role
  level?: 1 | 2
  firstName: string
  lastName: string
  empId: string
  jobTitle: string
  company: string
  avatar: string
  active: boolean
}
