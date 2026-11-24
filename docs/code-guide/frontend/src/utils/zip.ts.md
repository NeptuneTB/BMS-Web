# `frontend/src/utils/zip.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/utils/`](README.md) · ไฟล์จริง: [`frontend/src/utils/zip.ts`](../../../../../frontend/src/utils/zip.ts)

## ไฟล์นี้ทำอะไร

ตัวสร้างไฟล์ .zip ในเบราว์เซอร์ (ไม่ต้องพึ่งเครื่องมือภายนอก) ใช้กับปุ่ม "ดาวน์โหลดทั้งหมด" ของรูปและเอกสาร
ไฟล์ zip มีโครงตามมาตรฐาน: [หัวไฟล์ + ข้อมูล] ของแต่ละไฟล์ → [สารบัญ] ของทุกไฟล์ → [ท้ายไฟล์] บอกว่าสารบัญอยู่ตรงไหน
ไฟล์นี้เก็บแบบไม่บีบอัด (เร็วและง่าย รูป JPEG บีบอัดมาแล้วอยู่แล้ว)

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/sections/ReportSection.tsx`](../components/detail/sections/ReportSection.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
const CRC_TABLE = (() => {
```

สร้างตาราง CRC ล่วงหน้าครั้งเดียว — CRC คือ "ลายนิ้วมือ" ของข้อมูลที่ zip ใช้ตรวจว่าไฟล์ไม่เสียหาย

**บรรทัด 2**

```ts
  const t: number[] = []
```

เตรียมรายการว่าง

**บรรทัด 3**

```ts
  for (let n = 0; n < 256; n++) {
```

ทำ 256 รอบ (ค่าที่เป็นไปได้ของ 1 ไบต์)

**บรรทัด 4**

```ts
    let c = n
```

เริ่มจากค่า n

**บรรทัด 5**

```ts
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
```

คำนวณตามสูตรมาตรฐานของ CRC32 8 รอบ (ตัวเลข 0xedb88320 คือค่าคงที่ของสูตร)

**บรรทัด 6**

```ts
    t[n] = c >>> 0
```

เก็บผลลงตาราง (>>> 0 ทำให้เป็นจำนวนเต็มบวก)

**บรรทัด 7**

```ts
  }
```

ปิดรอบ

**บรรทัด 8**

```ts
  return t
```

ส่งตารางที่เสร็จแล้วกลับ

**บรรทัด 9**

```ts
})()
```

ปิด และสั่งให้ทำงานทันที (ผลเก็บใน CRC_TABLE)

**บรรทัด 11**

```ts
/** คำนวณ CRC32 */
```

คอมเมนต์

**บรรทัด 12**

```ts
export function crc32(data: Uint8Array) {
```

ฟังก์ชัน crc32 รับข้อมูลเป็นไบต์

**บรรทัด 13**

```ts
  let c = 0xffffffff
```

ค่าเริ่มต้นตามสูตร

**บรรทัด 14**

```ts
  for (let i = 0; i < data.length; i++) c = CRC_TABLE[(c ^ data[i]) & 255] ^ (c >>> 8)
```

วนทีละไบต์ คำนวณต่อโดยใช้ตาราง

**บรรทัด 15**

```ts
  return (c ^ 0xffffffff) >>> 0
```

กลับบิตตามสูตรและคืนผลเป็นจำนวนเต็มบวก

**บรรทัด 16**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 18**

```ts
/** สร้างไฟล์ .zip (แบบไม่บีบอัด) ในเบราว์เซอร์ — ใช้กับปุ่ม Download all */
```

คอมเมนต์

**บรรทัด 19**

```ts
export function makeZip(files: { name: string; data: Uint8Array }[]) {
```

ฟังก์ชัน makeZip รับรายการไฟล์ (ชื่อ + ข้อมูล) — คืนไฟล์ zip

**บรรทัด 20**

```ts
  const enc = new TextEncoder()
```

ตัวแปลงข้อความเป็นไบต์ (ใช้กับชื่อไฟล์ เพื่อรองรับชื่อภาษาไทย)

**บรรทัด 21**

```ts
  const parts: BlobPart[] = []
```

รายการส่วน "หัวไฟล์ + ข้อมูล"

**บรรทัด 22**

```ts
  const central: BlobPart[] = []
```

รายการส่วน "สารบัญ"

**บรรทัด 23**

```ts
  let offset = 0
```

ตำแหน่งปัจจุบันในไฟล์ zip (นับเป็นไบต์) — สารบัญต้องรู้ว่าแต่ละไฟล์เริ่มตรงไหน

**บรรทัด 24**

```ts
  const d = new Date()
```

วันเวลาปัจจุบัน

**บรรทัด 25**

```ts
  const dosTime = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1)
```

แปลงเวลาเป็นรูปแบบของ zip (รูปแบบเก่าจาก DOS: ชั่วโมง นาที วินาที/2 อัดรวมในตัวเลขเดียว)

**บรรทัด 26**

```ts
  const dosDate = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate()
```

แปลงวันที่เป็นรูปแบบของ zip (ปีนับจาก 1980, เดือน, วัน อัดรวมในตัวเลขเดียว)

**บรรทัด 28**

```ts
  for (const f of files) {
```

วนทีละไฟล์

**บรรทัด 29**

```ts
    const name = enc.encode(f.name)
```

แปลงชื่อไฟล์เป็นไบต์

**บรรทัด 30**

```ts
    const crc = crc32(f.data)
```

คำนวณลายนิ้วมือ CRC ของข้อมูล

**บรรทัด 31**

```ts
    const size = f.data.length
```

ขนาดข้อมูล

**บรรทัด 33**

```ts
    const local = new DataView(new ArrayBuffer(30))
```

สร้างหัวไฟล์ขนาด 30 ไบต์ (ตามมาตรฐาน zip)

**บรรทัด 34**

```ts
    local.setUint32(0, 0x04034b50, true)
```

รหัสบอกว่า "นี่คือหัวไฟล์" (0x04034b50)

**บรรทัด 35**

```ts
    local.setUint16(4, 20, true)
```

เวอร์ชันของ zip ที่ต้องใช้เปิด

**บรรทัด 36**

```ts
    local.setUint16(6, 0x0800, true) // ชื่อไฟล์เป็น UTF-8
```

ธงบอกว่าชื่อไฟล์เป็น UTF-8 (ให้ชื่อไทยแสดงถูก)

**บรรทัด 37–38**

```ts
    local.setUint16(10, dosTime, true)
    local.setUint16(12, dosDate, true)
```

เวลาและวันที่ของไฟล์

**บรรทัด 39**

```ts
    local.setUint32(14, crc, true)
```

ลายนิ้วมือ CRC

**บรรทัด 40–41**

```ts
    local.setUint32(18, size, true)
    local.setUint32(22, size, true)
```

ขนาดก่อนและหลังบีบอัด (เท่ากันเพราะไม่บีบอัด)

**บรรทัด 42**

```ts
    local.setUint16(26, name.length, true)
```

ความยาวชื่อไฟล์

**บรรทัด 43**

```ts
    parts.push(local.buffer, name, f.data as Uint8Array<ArrayBuffer>)
```

เก็บหัวไฟล์ ชื่อไฟล์ และข้อมูลต่อกันไว้

**บรรทัด 45**

```ts
    const cen = new DataView(new ArrayBuffer(46))
```

สร้างรายการสารบัญขนาด 46 ไบต์ของไฟล์นี้

**บรรทัด 46**

```ts
    cen.setUint32(0, 0x02014b50, true)
```

รหัสบอกว่า "นี่คือรายการสารบัญ" (0x02014b50)

**บรรทัด 47–48**

```ts
    cen.setUint16(4, 20, true)
    cen.setUint16(6, 20, true)
```

เวอร์ชันที่สร้าง และเวอร์ชันที่ต้องใช้เปิด

**บรรทัด 49**

```ts
    cen.setUint16(8, 0x0800, true)
```

ธงชื่อไฟล์ UTF-8

**บรรทัด 50–51**

```ts
    cen.setUint16(12, dosTime, true)
    cen.setUint16(14, dosDate, true)
```

เวลาและวันที่

**บรรทัด 52**

```ts
    cen.setUint32(16, crc, true)
```

ลายนิ้วมือ CRC

**บรรทัด 53–54**

```ts
    cen.setUint32(20, size, true)
    cen.setUint32(24, size, true)
```

ขนาดก่อนและหลังบีบอัด

**บรรทัด 55**

```ts
    cen.setUint16(28, name.length, true)
```

ความยาวชื่อไฟล์

**บรรทัด 56**

```ts
    cen.setUint32(42, offset, true)
```

ตำแหน่งที่หัวไฟล์นี้เริ่มในไฟล์ zip

**บรรทัด 57**

```ts
    central.push(cen.buffer, name)
```

เก็บรายการสารบัญและชื่อไฟล์ไว้

**บรรทัด 59**

```ts
    offset += 30 + name.length + size
```

เลื่อนตำแหน่งไปท้ายไฟล์นี้ (หัว 30 ไบต์ + ชื่อ + ข้อมูล)

**บรรทัด 60**

```ts
  }
```

ปิดรอบ

**บรรทัด 62**

```ts
  const cenSize = central.reduce<number>((s, p) => s + (p as ArrayBuffer | Uint8Array).byteLength, 0)
```

รวมขนาดของสารบัญทั้งหมด

**บรรทัด 63**

```ts
  const end = new DataView(new ArrayBuffer(22))
```

สร้างส่วนท้ายไฟล์ขนาด 22 ไบต์

**บรรทัด 64**

```ts
  end.setUint32(0, 0x06054b50, true)
```

รหัสบอกว่า "นี่คือท้ายไฟล์" (0x06054b50)

**บรรทัด 65–66**

```ts
  end.setUint16(8, files.length, true)
  end.setUint16(10, files.length, true)
```

จำนวนไฟล์ทั้งหมด (ใส่ 2 ช่องตามมาตรฐาน)

**บรรทัด 67**

```ts
  end.setUint32(12, cenSize, true)
```

ขนาดของสารบัญ

**บรรทัด 68**

```ts
  end.setUint32(16, offset, true)
```

ตำแหน่งที่สารบัญเริ่ม

**บรรทัด 69**

```ts
  return new Blob([...parts, ...central, end.buffer], { type: 'application/zip' })
```

ต่อทุกส่วนเป็นไฟล์ zip ไฟล์เดียว (ชนิด application/zip) แล้วส่งกลับ

**บรรทัด 70**

```ts
}
```

ปิดฟังก์ชัน
