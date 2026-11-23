/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ระบบข้อความแจ้งเตือนชั่วคราวมุมขวาล่าง (เช่น 'บันทึกแล้ว') เรียก toast('ข้อความ')
 *   แล้วข้อความจะหายเองใน 3 วินาที
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - app/router/ProtectedRoute.tsx
 *   - components/detail/DetailPanel.tsx
 *   - components/detail/DuplicateDialog.tsx
 *   - components/detail/MoreMenu.tsx
 *   - components/detail/sections/ReportSection.tsx
 *   - components/detail/sections/RequestSection.tsx
 *   - components/ui/Toast.tsx
 *   - pages/login/index.tsx
 *   - pages/manage/AccountForm.tsx
 *   - pages/manage/ManagePanel.tsx
 *   - pages/my-account/ChangePasswordForm.tsx
 *   - pages/my-account/EditProfileForm.tsx
 *   - …และอีก 1 ไฟล์ (ดู docs/code-guide/file-map.md)
 * ── จบคู่มือไฟล์ ──
 */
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
