/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตั้งค่า TanStack Query — ตัวช่วยโหลดข้อมูลจาก API จำข้อมูลไว้ (cache) และโหลดใหม่เมื่อข้อมูลเปลี่ยน
 *   ทำให้แต่ละหน้าไม่ต้องเขียนโค้ดโหลดเอง
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - app/providers/AppProviders.tsx
 * ── จบคู่มือไฟล์ ──
 */
import { useState } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

type QueryProviderProps = {
  children?: React.ReactNode
}

/** TanStack Query client */
export default function QueryProvider({ children }: QueryProviderProps) {
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: { queries: { staleTime: 30_000, retry: 1, refetchOnWindowFocus: false } },
      }),
  )
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>
}
