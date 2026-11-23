/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตัวช่วยเรื่องไฟล์: แสดงขนาดไฟล์ (KB / MB) ดาวน์โหลดไฟล์ และย่อรูปก่อนอัปโหลด
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/detail/MoreMenu.tsx
 *   - components/detail/report/DocCard.tsx
 *   - components/detail/report/ImageCard.tsx
 *   - components/detail/sections/ReportSection.tsx
 *   - mocks/handlers.ts
 *   - pages/my-account/EditProfileForm.tsx
 * ── จบคู่มือไฟล์ ──
 */
/** แสดงขนาดไฟล์ (KB / MB) */
export function fmtSize(bytes: number) {
  if (bytes >= 1048576) return (bytes / 1048576).toFixed(1) + ' MB'
  if (bytes >= 1024) return Math.round(bytes / 1024) + ' KB'
  return bytes + ' B'
}

/** นามสกุลไฟล์ (ตัวพิมพ์ใหญ่) */
export function extOf(name: string) {
  const m = /\.([a-z0-9]+)$/i.exec(name || '')
  return m ? m[1].toUpperCase() : 'FILE'
}

/** ดาวน์โหลด blob เป็นไฟล์ */
export function downloadBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = name
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 4000)
}

/** แปลง blob เป็น data URL */
export function blobToDataUrl(blob: Blob) {
  return new Promise<string>((resolve, reject) => {
    const fr = new FileReader()
    fr.onload = () => resolve(fr.result as string)
    fr.onerror = reject
    fr.readAsDataURL(blob)
  })
}

/** ย่อรูปให้ด้านยาวไม่เกิน maxSize พิกเซลก่อนอัปโหลด */
export function downscaleImage(file: File, maxSize = 1400, quality = 0.82) {
  return new Promise<Blob>((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      const k = Math.min(1, maxSize / Math.max(img.width, img.height))
      const c = document.createElement('canvas')
      c.width = Math.round(img.width * k)
      c.height = Math.round(img.height * k)
      c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height)
      c.toBlob(
        (b) => {
          URL.revokeObjectURL(url)
          if (b) resolve(b)
          else reject(new Error('toBlob failed'))
        },
        'image/jpeg',
        quality,
      )
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('bad image'))
    }
    img.src = url
  })
}
