import { useSyncExternalStore } from 'react'

export type ToastType = 'ok' | 'err'
export interface ToastItem {
  id: number
  message: string
  type: ToastType
  leaving: boolean
}

// ที่เก็บ toast กลาง (เรียก toast() ได้จากทุกที่ ไม่ต้องมี Provider)
let items: ToastItem[] = []
let seq = 0
const listeners = new Set<() => void>()
const emit = () => listeners.forEach((l) => l())
const update = (next: ToastItem[]) => {
  items = next
  emit()
}

/** แสดงข้อความแจ้งเตือนชั่วคราว (หายเองใน 3 วินาที) */
export function toast(message: string, type: ToastType = 'ok') {
  const id = ++seq
  update([...items, { id, message, type, leaving: false }])
  setTimeout(() => update(items.map((t) => (t.id === id ? { ...t, leaving: true } : t))), 2600)
  setTimeout(() => update(items.filter((t) => t.id !== id)), 3000)
}

/** อ่านรายการ toast ปัจจุบัน (ใช้ใน <ToastHost />) */
export function useToastItems() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => items,
  )
}

/** แสดงข้อความแจ้งเตือนชั่วคราว (toast) */
export function useToast() {
  return { toast }
}
