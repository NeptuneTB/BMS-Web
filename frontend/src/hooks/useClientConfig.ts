import { useQuery } from '@tanstack/react-query'
import { DEFAULT_CLIENT_CONFIG, getClientConfig } from '../api/client-config.api'
import { queryKeys } from '../api/query-keys'

/** ค่าตั้งจาก backend (.env) — ระหว่างโหลด / โหลดไม่ได้ ใช้ค่าเริ่มต้น */
export function useClientConfig() {
  const { data } = useQuery({
    queryKey: queryKeys.clientConfig,
    queryFn: getClientConfig,
    staleTime: Infinity,
  })
  return data ?? DEFAULT_CLIENT_CONFIG
}
