# `frontend/src/utils/file.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/utils/`](README.md) · ไฟล์จริง: [`frontend/src/utils/file.ts`](../../../../../frontend/src/utils/file.ts)

## ไฟล์นี้ทำอะไร

ตัวช่วยเรื่องไฟล์: แสดงขนาดไฟล์, หานามสกุล, ดาวน์โหลดไฟล์, แปลงไฟล์เป็นข้อความ, และย่อรูปก่อนอัปโหลด

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/MoreMenu.tsx`](../components/detail/MoreMenu.tsx.md)
- [`frontend/src/components/detail/report/DocCard.tsx`](../components/detail/report/DocCard.tsx.md)
- [`frontend/src/components/detail/report/ImageCard.tsx`](../components/detail/report/ImageCard.tsx.md)
- [`frontend/src/components/detail/sections/ReportSection.tsx`](../components/detail/sections/ReportSection.tsx.md)
- [`frontend/src/mocks/handlers.ts`](../mocks/handlers.ts.md)
- [`frontend/src/pages/my-account/EditProfileForm.tsx`](../pages/my-account/EditProfileForm.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** แสดงขนาดไฟล์ (KB / MB) */
```

คอมเมนต์

**บรรทัด 2**

```ts
export function fmtSize(bytes: number) {
```

ฟังก์ชัน fmtSize รับขนาดเป็นไบต์

**บรรทัด 3**

```ts
  if (bytes >= 1048576) return (bytes / 1048576).toFixed(1) + ' MB'
```

ถ้าตั้งแต่ 1 MB (1,048,576 ไบต์) ขึ้นไป แสดงเป็น MB ทศนิยม 1 ตำแหน่ง (เช่น 2.4 MB)

**บรรทัด 4**

```ts
  if (bytes >= 1024) return Math.round(bytes / 1024) + ' KB'
```

ถ้าตั้งแต่ 1 KB ขึ้นไป แสดงเป็น KB ปัดเป็นจำนวนเต็ม

**บรรทัด 5**

```ts
  return bytes + ' B'
```

ไม่ถึง 1 KB แสดงเป็นไบต์ (B)

**บรรทัด 6**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 8**

```ts
/** นามสกุลไฟล์ (ตัวพิมพ์ใหญ่) */
```

คอมเมนต์

**บรรทัด 9**

```ts
export function extOf(name: string) {
```

ฟังก์ชัน extOf รับชื่อไฟล์

**บรรทัด 10**

```ts
  const m = /\.([a-z0-9]+)$/i.exec(name || '')
```

หาส่วนหลังจุดตัวสุดท้ายของชื่อไฟล์ (นามสกุล) ด้วยรูปแบบค้นหา (regex)

**บรรทัด 11**

```ts
  return m ? m[1].toUpperCase() : 'FILE'
```

ถ้าเจอ คืนนามสกุลเป็นตัวพิมพ์ใหญ่ (pdf → PDF) ถ้าไม่เจอ คืน "FILE"

**บรรทัด 12**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 14**

```ts
/** ดาวน์โหลด blob เป็นไฟล์ */
```

คอมเมนต์

**บรรทัด 15**

```ts
export function downloadBlob(blob: Blob, name: string) {
```

ฟังก์ชัน downloadBlob รับข้อมูลไฟล์และชื่อไฟล์ — สั่งให้เบราว์เซอร์ดาวน์โหลด

**บรรทัด 16**

```ts
  const url = URL.createObjectURL(blob)
```

สร้างที่อยู่ชั่วคราวที่ชี้ไปยังข้อมูลไฟล์ในหน่วยความจำ

**บรรทัด 17**

```ts
  const a = document.createElement('a')
```

สร้างลิงก์ (<a>) ขึ้นมาใหม่ (ยังไม่แสดงบนจอ)

**บรรทัด 18**

```ts
  a.href = url
```

ให้ลิงก์ชี้ไปที่อยู่ชั่วคราว

**บรรทัด 19**

```ts
  a.download = name
```

บอกว่าลิงก์นี้เป็นการดาวน์โหลด พร้อมชื่อไฟล์ที่จะบันทึก

**บรรทัด 20**

```ts
  document.body.append(a)
```

วางลิงก์ลงในหน้าเว็บ (บางเบราว์เซอร์ต้องมีในหน้าก่อนกด)

**บรรทัด 21**

```ts
  a.click()
```

สั่งกดลิงก์ → เบราว์เซอร์เริ่มดาวน์โหลด

**บรรทัด 22**

```ts
  a.remove()
```

เอาลิงก์ออกจากหน้า

**บรรทัด 23**

```ts
  setTimeout(() => URL.revokeObjectURL(url), 4000)
```

รอ 4 วินาทีแล้วคืนหน่วยความจำของที่อยู่ชั่วคราว (ให้เวลาเบราว์เซอร์ดาวน์โหลดก่อน)

**บรรทัด 24**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 26**

```ts
/** แปลง blob เป็น data URL */
```

คอมเมนต์

**บรรทัด 27**

```ts
export function blobToDataUrl(blob: Blob) {
```

ฟังก์ชัน blobToDataUrl: แปลงข้อมูลไฟล์เป็นข้อความ (data URL) ที่เก็บหรือแสดงเป็นรูปได้

**บรรทัด 28**

```ts
  return new Promise<string>((resolve, reject) => {
```

ทำงานแบบรอผล (Promise) — resolve = สำเร็จพร้อมผล, reject = ล้มเหลว

**บรรทัด 29**

```ts
    const fr = new FileReader()
```

สร้างตัวอ่านไฟล์ของเบราว์เซอร์

**บรรทัด 30**

```ts
    fr.onload = () => resolve(fr.result as string)
```

เมื่ออ่านเสร็จ ส่งผลลัพธ์ (ข้อความ) กลับ

**บรรทัด 31**

```ts
    fr.onerror = reject
```

ถ้าอ่านพลาด แจ้งล้มเหลว

**บรรทัด 32**

```ts
    fr.readAsDataURL(blob)
```

เริ่มอ่านไฟล์เป็น data URL

**บรรทัด 33–34**

```ts
  })
}
```

ปิดงานรอผลและปิดฟังก์ชัน

**บรรทัด 36**

```ts
/** ย่อรูปให้ด้านยาวไม่เกิน maxSize พิกเซลก่อนอัปโหลด */
```

คอมเมนต์

**บรรทัด 37**

```ts
export function downscaleImage(file: File, maxSize = 1400, quality = 0.82) {
```

ฟังก์ชัน downscaleImage: ย่อรูปให้ด้านยาวไม่เกิน 1,400 พิกเซล และบีบอัดคุณภาพ 82% — ทำให้ไฟล์เล็กลง อัปโหลดเร็วขึ้น

**บรรทัด 38**

```ts
  return new Promise<Blob>((resolve, reject) => {
```

ทำงานแบบรอผล

**บรรทัด 39**

```ts
    const url = URL.createObjectURL(file)
```

สร้างที่อยู่ชั่วคราวของไฟล์รูป

**บรรทัด 40**

```ts
    const img = new Image()
```

สร้างตัวรูปว่าง ๆ ในหน่วยความจำ

**บรรทัด 41**

```ts
    img.onload = () => {
```

เมื่อโหลดรูปเสร็จ ทำสิ่งต่อไปนี้

**บรรทัด 42**

```ts
      const k = Math.min(1, maxSize / Math.max(img.width, img.height))
```

คำนวณอัตราย่อ: ด้านยาว / ขนาดสูงสุด ถ้ารูปเล็กอยู่แล้วใช้ 1 (ไม่ขยาย)

**บรรทัด 43**

```ts
      const c = document.createElement('canvas')
```

สร้างผืนวาดภาพ (canvas)

**บรรทัด 44–45**

```ts
      c.width = Math.round(img.width * k)
      c.height = Math.round(img.height * k)
```

ตั้งความกว้างและความสูงตามอัตราย่อ

**บรรทัด 46**

```ts
      c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height)
```

วาดรูปลงผืนในขนาดใหม่

**บรรทัด 47–55**

```ts
      c.toBlob(
        (b) => {
          URL.revokeObjectURL(url)
          if (b) resolve(b)
          else reject(new Error('toBlob failed'))
        },
        'image/jpeg',
        quality,
      )
```

แปลงผืนวาดเป็นไฟล์ JPEG คุณภาพตามที่กำหนด: เมื่อเสร็จคืนหน่วยความจำ แล้วส่งไฟล์กลับ (ถ้าแปลงไม่ได้แจ้งล้มเหลว)

**บรรทัด 56**

```ts
    }
```

ปิดส่วนที่ทำเมื่อโหลดรูปเสร็จ

**บรรทัด 57–60**

```ts
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('bad image'))
    }
```

ถ้าโหลดรูปไม่ได้ (ไฟล์เสียหรือไม่ใช่รูป) คืนหน่วยความจำแล้วแจ้งล้มเหลว

**บรรทัด 61**

```ts
    img.src = url
```

เริ่มโหลดรูปจากที่อยู่ชั่วคราว (เมื่อโหลดเสร็จจะไปทำบรรทัด 41)

**บรรทัด 62–63**

```ts
  })
}
```

ปิดงานรอผลและปิดฟังก์ชัน
