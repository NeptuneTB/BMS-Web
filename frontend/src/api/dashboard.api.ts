import type { DashboardSummary } from '../types/dashboard'
import { env } from '../config/env'
import { realBackendOnly } from './mock'
import { get } from './client'
import { withThaiStatus } from './status-codes'

/** ตัวเลข Dashboard */
export async function getDashboard(): Promise<DashboardSummary> {
  if (env.useMock) return realBackendOnly()
  const d = await get<DashboardSummary>('/dashboard')
  return { ...d, upcoming: d.upcoming.map(withThaiStatus), overdueList: d.overdueList.map(withThaiStatus) }
}
