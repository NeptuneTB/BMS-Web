# `frontend/src/mocks/handlers.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/mocks/handlers.ts`](../../../../../../frontend/src/mocks/handlers.ts) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

"backend ปลอม" ที่ทำงานในเบราว์เซอร์ทั้งหมด ใช้ระหว่างที่ยังไม่มี backend จริง (เปิดด้วย VITE_USE_MOCK=true)
ทุกฟังก์ชันในไฟล์ api/ จะมาเรียกฟังก์ชันชื่อเดียวกันที่นี่
ข้อมูลเก็บใน localStorage ของเบราว์เซอร์ (แก้แล้วยังอยู่หลังรีเฟรช แต่เห็นเฉพาะเครื่องนั้น) ส่วนไฟล์ที่อัปโหลดเก็บใน IndexedDB
เมื่อต่อ backend จริงแล้ว ลบไฟล์นี้ทิ้งได้ทั้งโฟลเดอร์

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (31 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 32–38**

```ts
/* =====================================================================
   API จำลอง — ทำงานในเบราว์เซอร์ทั้งหมด (เปิดด้วย VITE_USE_MOCK=true)
   - ข้อมูลเก็บใน localStorage ('bms.mock.db.v2') แก้ไขแล้วยังอยู่หลังรีเฟรช
   - ไฟล์ที่อัปโหลดเก็บใน IndexedDB ('bms-mock-blobs')
   - ล้างข้อมูลกลับเป็นชุดเริ่มต้น: เรียก resetMockData() หรือลบ key ใน localStorage
   ฟังก์ชันในไฟล์นี้มีชื่อ/รูปแบบตรงกับ src/api/*.api.ts
   ===================================================================== */
```

คอมเมนต์หัวไฟล์: อธิบายว่าไฟล์นี้คืออะไร เก็บข้อมูลที่ไหน และวิธีล้างข้อมูล (ชื่อ key v2 ในคอมเมนต์เป็นของเดิม ปัจจุบันใช้ v3)

**บรรทัด 39**

```ts
import { CATEGORIES } from '../constants/categories'
```

ดึงรายชื่อหมวดอุปกรณ์

**บรรทัด 40**

```ts
import { env } from '../config/env'
```

ดึงค่าตั้ง (ดูว่าบังคับล็อกอินไหม)

**บรรทัด 41**

```ts
import type { User, Role } from '../types/user'
```

ดึงนิยามผู้ใช้และบทบาท

**บรรทัด 42**

```ts
import type { Attachment, AttachmentKind } from '../types/attachment'
```

ดึงนิยามไฟล์แนบ

**บรรทัด 43**

```ts
import type { Device, DeviceCategory, FormType, InspectionField } from '../types/device'
```

ดึงนิยามอุปกรณ์ หมวด ชนิดแบบฟอร์ม และหัวข้อแบบฟอร์ม

**บรรทัด 44**

```ts
import type { NotificationItem } from '../types/notification'
```

ดึงนิยามรายการแจ้งเตือน

**บรรทัด 45**

```ts
import type { MaintenanceRecord, RecordSection, RecordSummary, SignatureBlock } from '../types/record'
```

ดึงนิยาม Request และที่เกี่ยวข้อง

**บรรทัด 46**

```ts
import { pad2, parseYmd, todayStr } from '../utils/date'
```

ดึงตัวช่วยวันที่

**บรรทัด 47**

```ts
import { blobToDataUrl, downscaleImage } from '../utils/file'
```

ดึงตัวช่วยแปลงไฟล์เป็นข้อความ และย่อรูป

**บรรทัด 48**

```ts
import type { UserInput } from '../api/users.api'
```

ดึงนิยามข้อมูลตอนเพิ่มบัญชี

**บรรทัด 49**

```ts
import type { RecordInput } from '../api/inspections.api'
```

ดึงนิยามข้อมูลตอนสร้าง Request

**บรรทัด 50**

```ts
import { buildSeed, DEVICES, FORMS, serviceOptions, type MockAccount, type MockAttachment, type MockDb, type MockRecord } from './seed'
```

ดึงข้อมูลตั้งต้นจาก seed.ts: ตัวสร้างฐานข้อมูลเริ่มต้น รายชื่ออุปกรณ์ แบบฟอร์มตรวจ ตัวเลือกบริการ และนิยามข้อมูลในฐานข้อมูลจำลอง

**บรรทัด 52**

```ts
const DB_KEY = 'bms.mock.db.v3' // v3: บทบาทเป็น SUPER_ADMIN / ADMIN / TECHNICIAN / VIEWER
```

ชื่อที่ใช้เก็บฐานข้อมูลจำลองใน localStorage (รุ่น v3 — บทบาทแบบใหม่)

**บรรทัด 53**

```ts
const OLD_DB_KEY = 'bms.mock.db.v2' // v2: ค่าสถานะเป็นภาษาไทย, บทบาทแบบเดิม admin(level) / tech / user
```

ชื่อของรุ่นเก่า v2 (ใช้ตอนย้ายข้อมูล)

**บรรทัด 54**

```ts
const SESSION_KEY = 'bms.mock.session'
```

ชื่อที่ใช้เก็บว่าใครล็อกอินอยู่

**บรรทัด 56**

```ts
/** หน่วงเวลาเล็กน้อยให้เห็นสถานะ "กำลังโหลด" เหมือนเรียก server จริง */
```

คอมเมนต์

**บรรทัด 57**

```ts
const delay = (ms = 120) => new Promise((r) => setTimeout(r, ms))
```

ฟังก์ชัน delay: รอสักครู่ (ค่าเริ่มต้น 0.12 วินาที) — ทำให้เห็นสถานะ "กำลังโหลด" เหมือนเรียก server จริง

**บรรทัด 58**

```ts
const clone = <T,>(v: T): T => structuredClone(v)
```

ฟังก์ชัน clone: คัดลอกข้อมูลทั้งก้อน (ส่งสำเนาออกไป กันหน้าเว็บแก้ข้อมูลในฐานข้อมูลจำลองโดยตรง)

**บรรทัด 60**

```ts
/* ---------- localStorage (กันกรณีถูกบล็อก) ---------- */
```

คอมเมนต์: ตัวช่วย localStorage ที่กันพังเมื่อเบราว์เซอร์ห้ามใช้ (เช่น โหมดส่วนตัวบางแบบ)

**บรรทัด 61**

```ts
const memLs: Record<string, string> = {}
```

ที่เก็บสำรองในหน่วยความจำ (หายเมื่อรีเฟรช)

**บรรทัด 62**

```ts
const ls = {
```

เริ่มตัวช่วย ls

**บรรทัด 63–69**

```ts
  get: (k: string) => {
    try {
      return localStorage.getItem(k)
    } catch {
      return memLs[k] ?? null
    }
  },
```

get — อ่านค่า: ลองอ่านจาก localStorage ถ้าพลาดอ่านจากที่เก็บสำรอง

**บรรทัด 70–76**

```ts
  set: (k: string, v: string) => {
    try {
      localStorage.setItem(k, v)
    } catch {
      memLs[k] = v
    }
  },
```

set — เขียนค่า: ลองเขียน localStorage ถ้าพลาดเขียนที่เก็บสำรอง

**บรรทัด 77–83**

```ts
  del: (k: string) => {
    try {
      localStorage.removeItem(k)
    } catch {
      delete memLs[k]
    }
  },
```

del — ลบค่า: ลองลบจาก localStorage ถ้าพลาดลบจากที่เก็บสำรอง

**บรรทัด 84**

```ts
}
```

ปิดตัวช่วย

**บรรทัด 86**

```ts
let db: MockDb = load()
```

โหลดฐานข้อมูลจำลองเก็บไว้ในตัวแปร db (ทำครั้งเดียวตอนไฟล์ถูกโหลด)

**บรรทัด 88**

```ts
function load(): MockDb {
```

ฟังก์ชัน load — อ่านฐานข้อมูลจำลอง

**บรรทัด 89**

```ts
  try {
```

เริ่มลองทำ

**บรรทัด 90**

```ts
    const raw = ls.get(DB_KEY)
```

อ่านข้อความที่เก็บไว้ (รุ่น v3)

**บรรทัด 91–94**

```ts
    if (raw) {
      const d = JSON.parse(raw) as MockDb
      if (Array.isArray(d.accounts) && Array.isArray(d.records)) return d
    }
```

ถ้ามี แปลงข้อความกลับเป็นข้อมูล และถ้ามีรายการบัญชีและ Request ครบ ใช้ข้อมูลนี้เลย

**บรรทัด 95**

```ts
    // ย้ายข้อมูลจาก v2 (เก็บรายการที่ผู้ใช้แก้ไว้) โดยแปลงบทบาทเดิมเป็นบทบาทใหม่
```

คอมเมนต์: ถ้ายังไม่มี v3 ลองย้ายจาก v2

**บรรทัด 96**

```ts
    const old = ls.get(OLD_DB_KEY)
```

อ่านข้อมูลรุ่น v2

**บรรทัด 97–99**

```ts
    if (old) {
      const d = JSON.parse(old) as MockDb
      if (Array.isArray(d.accounts) && Array.isArray(d.records)) {
```

ถ้ามีและถูกต้อง...

**บรรทัด 100**

```ts
        d.accounts = d.accounts.map((a) => ({ ...a, role: migrateRole(a as unknown as { role: string; level?: number }) }))
```

แปลงบทบาทของทุกบัญชีเป็นแบบใหม่

**บรรทัด 101**

```ts
        for (const a of d.accounts) delete (a as { level?: number }).level
```

ลบช่อง level (ไม่ใช้แล้ว)

**บรรทัด 102**

```ts
        ls.set(DB_KEY, JSON.stringify(d))
```

บันทึกเป็นรุ่น v3

**บรรทัด 103**

```ts
        ls.del(OLD_DB_KEY)
```

ลบรุ่น v2 ทิ้ง

**บรรทัด 104**

```ts
        return d
```

ใช้ข้อมูลที่ย้ายแล้ว

**บรรทัด 105–106**

```ts
      }
    }
```

ปิดเงื่อนไข

**บรรทัด 107–109**

```ts
  } catch {
    /* ข้อมูลเสีย -> สร้างใหม่ */
  }
```

ถ้าข้อมูลเสีย (อ่านไม่ออก) ไม่ทำอะไร ไปสร้างใหม่ด้านล่าง

**บรรทัด 110**

```ts
  const d = buildSeed()
```

สร้างฐานข้อมูลเริ่มต้นจาก seed.ts

**บรรทัด 111**

```ts
  ls.set(DB_KEY, JSON.stringify(d))
```

บันทึกลง localStorage

**บรรทัด 112**

```ts
  return d
```

ใช้ข้อมูลเริ่มต้น

**บรรทัด 113**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 114**

```ts
const save = () => ls.set(DB_KEY, JSON.stringify(db))
```

ฟังก์ชัน save — บันทึกฐานข้อมูลจำลองทั้งก้อนลง localStorage (เรียกทุกครั้งหลังแก้ข้อมูล)

**บรรทัด 116**

```ts
/** แปลงบทบาทแบบเดิม (mockup) เป็นบทบาทใหม่ — admin L1 → SUPER_ADMIN, admin L2 → ADMIN, tech → TECHNICIAN, user → VIEWER */
```

คอมเมนต์

**บรรทัด 117**

```ts
function migrateRole(a: { role: string; level?: number }): Role {
```

ฟังก์ชัน migrateRole: แปลงบทบาทแบบเดิมเป็นแบบใหม่

**บรรทัด 118**

```ts
  if (a.role === 'admin') return a.level === 1 ? 'SUPER_ADMIN' : 'ADMIN'
```

admin ระดับ 1 → SUPER_ADMIN / admin ระดับอื่น → ADMIN

**บรรทัด 119**

```ts
  if (a.role === 'tech') return 'TECHNICIAN'
```

tech → TECHNICIAN

**บรรทัด 120**

```ts
  if (a.role === 'user') return 'VIEWER'
```

user → VIEWER

**บรรทัด 121**

```ts
  return a.role as Role
```

ถ้าเป็นแบบใหม่อยู่แล้ว ใช้ตามเดิม

**บรรทัด 122**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 124**

```ts
/** ล้างข้อมูลจำลองกลับเป็นชุดเริ่มต้น */
```

คอมเมนต์

**บรรทัด 125**

```ts
export async function resetMockData() {
```

ฟังก์ชัน resetMockData — ล้างทุกอย่างกลับเป็นค่าเริ่มต้น

**บรรทัด 126**

```ts
  await blobs.clear()
```

ลบไฟล์ที่อัปโหลดทั้งหมด

**บรรทัด 127**

```ts
  ls.del(DB_KEY)
```

ลบฐานข้อมูลจำลอง

**บรรทัด 128**

```ts
  ls.del(SESSION_KEY)
```

ลบสถานะล็อกอิน

**บรรทัด 129**

```ts
  db = load()
```

โหลดใหม่ (จะสร้างข้อมูลเริ่มต้นเพราะไม่มีของเดิมแล้ว)

**บรรทัด 130**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 132**

```ts
/* ---------- ไฟล์ที่อัปโหลด (IndexedDB) ---------- */
```

คอมเมนต์: ที่เก็บไฟล์อัปโหลดใน IndexedDB (ฐานข้อมูลในเบราว์เซอร์ที่เก็บไฟล์ใหญ่ได้)

**บรรทัด 133**

```ts
const blobs = (() => {
```

เริ่มสร้างตัวจัดการไฟล์ blobs

**บรรทัด 134**

```ts
  const mem = new Map<string, Blob>()
```

ที่เก็บสำรองในหน่วยความจำ (อ่านเร็ว และใช้แทนถ้า IndexedDB ใช้ไม่ได้)

**บรรทัด 135**

```ts
  let dbp: Promise<IDBDatabase> | null = null
```

การเชื่อมต่อ IndexedDB (เปิดครั้งเดียว ใช้ซ้ำ)

**บรรทัด 136–142**

```ts
  const open = () =>
    (dbp ??= new Promise((res, rej) => {
      const rq = indexedDB.open('bms-mock-blobs', 1)
      rq.onupgradeneeded = () => rq.result.createObjectStore('b')
      rq.onsuccess = () => res(rq.result)
      rq.onerror = () => rej(rq.error)
    }))
```

ฟังก์ชัน open: เปิดฐานข้อมูลชื่อ bms-mock-blobs — ถ้าเปิดครั้งแรกให้สร้างที่เก็บชื่อ b / สำเร็จส่งการเชื่อมต่อกลับ / พลาดแจ้งข้อผิดพลาด

**บรรทัด 143–151**

```ts
  const tx = async <T,>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T> | void) => {
    const idb = await open()
    return new Promise<T | undefined>((res, rej) => {
      const t = idb.transaction('b', mode)
      const rq = fn(t.objectStore('b'))
      t.oncomplete = () => res(rq ? rq.result : undefined)
      t.onerror = () => rej(t.error)
    })
  }
```

ฟังก์ชัน tx: ทำงาน 1 ครั้งกับที่เก็บ (อ่านอย่างเดียวหรืออ่าน-เขียน) แล้วรอจนเสร็จ ส่งผลกลับ

**บรรทัด 152**

```ts
  return {
```

เริ่มส่งคืนชุดคำสั่ง

**บรรทัด 153–156**

```ts
    async put(id: string, b: Blob) {
      mem.set(id, b)
      await tx('readwrite', (s) => s.put(b, id)).catch(() => {})
    },
```

put — เก็บไฟล์: ใส่หน่วยความจำ แล้วเขียน IndexedDB (ถ้าพลาดไม่สนใจ)

**บรรทัด 157–162**

```ts
    async get(id: string) {
      if (mem.has(id)) return mem.get(id)!
      const b = await tx<Blob>('readonly', (s) => s.get(id)).catch(() => undefined)
      if (b) mem.set(id, b)
      return b ?? null
    },
```

get — อ่านไฟล์: มีในหน่วยความจำใช้เลย ไม่งั้นอ่านจาก IndexedDB แล้วจำไว้ ไม่เจอคืน null

**บรรทัด 163–166**

```ts
    async del(id: string) {
      mem.delete(id)
      await tx('readwrite', (s) => s.delete(id)).catch(() => {})
    },
```

del — ลบไฟล์: ลบจากหน่วยความจำและ IndexedDB

**บรรทัด 167–170**

```ts
    async clear() {
      mem.clear()
      await tx('readwrite', (s) => s.clear()).catch(() => {})
    },
```

clear — ลบไฟล์ทั้งหมด

**บรรทัด 171–172**

```ts
  }
})()
```

ปิดชุดคำสั่ง และสั่งสร้างทันที

**บรรทัด 174**

```ts
/* ---------- ไฟล์ตัวอย่าง: ชื่อไฟล์ใน mocks/assets -> URL ---------- */
```

คอมเมนต์: ไฟล์ตัวอย่างในโฟลเดอร์ mocks/assets

**บรรทัด 175**

```ts
const assetFiles = import.meta.glob('./assets/*', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
```

ให้ Vite หาไฟล์ทั้งหมดใน assets และได้ที่อยู่ของแต่ละไฟล์ (สำหรับรูป/เอกสารตัวอย่างใน Request เริ่มต้น)

**บรรทัด 176**

```ts
const SEED_URL: Record<string, string> = {}
```

เตรียมกล่อง ชื่อไฟล์ → ที่อยู่

**บรรทัด 177**

```ts
for (const [path, url] of Object.entries(assetFiles)) SEED_URL[path.replace(/^.*\/|\.[^.]+$/g, '')] = url
```

วนทุกไฟล์ ตัดโฟลเดอร์และนามสกุลออกให้เหลือชื่อเปล่า ๆ (เช่น img_ups) แล้วเก็บคู่กับที่อยู่

**บรรทัด 179**

```ts
const objectUrls = new Map<string, string>()
```

จำที่อยู่ชั่วคราวของไฟล์ที่อัปโหลด (สร้างครั้งเดียวต่อไฟล์)

**บรรทัด 181**

```ts
/** แปลงไฟล์แนบในฐานข้อมูลจำลอง -> Attachment ที่หน้าเว็บใช้ (มี url) */
```

คอมเมนต์

**บรรทัด 182**

```ts
async function toAttachment(a: MockAttachment): Promise<Attachment> {
```

ฟังก์ชัน toAttachment: แปลงข้อมูลไฟล์แนบในฐานข้อมูลจำลอง เป็นแบบที่หน้าเว็บใช้ (มีที่อยู่สำหรับเปิด)

**บรรทัด 183**

```ts
  let url: string | undefined
```

เตรียมที่อยู่

**บรรทัด 184**

```ts
  if (a.src === 'seed') url = SEED_URL[a.key ?? '']
```

ถ้าเป็นไฟล์ตัวอย่าง ใช้ที่อยู่จาก assets

**บรรทัด 185–194**

```ts
  else {
    url = objectUrls.get(a.id)
    if (!url) {
      const b = await blobs.get(a.id)
      if (b) {
        url = URL.createObjectURL(b)
        objectUrls.set(a.id, url)
      }
    }
  }
```

ถ้าเป็นไฟล์ที่อัปโหลด: ใช้ที่อยู่ที่สร้างไว้แล้ว ถ้ายังไม่มี อ่านไฟล์จาก IndexedDB แล้วสร้างที่อยู่ชั่วคราวและจำไว้

**บรรทัด 195**

```ts
  return { id: a.id, name: a.name, mime: a.mime, size: a.size, url }
```

ส่งข้อมูลไฟล์แนบกลับ (รหัส ชื่อ ชนิด ขนาด ที่อยู่)

**บรรทัด 196**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 198**

```ts
async function attachmentBlob(a: MockAttachment): Promise<Blob | null> {
```

ฟังก์ชัน attachmentBlob: ขอเนื้อไฟล์จริง (ใช้ตอนดาวน์โหลด)

**บรรทัด 199**

```ts
  if (a.src === 'blob') return blobs.get(a.id)
```

ไฟล์อัปโหลด → อ่านจาก IndexedDB

**บรรทัด 200–201**

```ts
  const url = SEED_URL[a.key ?? '']
  if (!url) return null
```

ไฟล์ตัวอย่าง → หาที่อยู่ ถ้าไม่มีคืน null

**บรรทัด 202**

```ts
  const res = await fetch(url)
```

ดึงไฟล์จากที่อยู่

**บรรทัด 203**

```ts
  return res.ok ? new Blob([await res.arrayBuffer()], { type: a.mime }) : null
```

สำเร็จแปลงเป็นไฟล์ ไม่งั้นคืน null

**บรรทัด 204**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 206**

```ts
/* ---------- ตัวช่วย ---------- */
```

คอมเมนต์: ตัวช่วยต่าง ๆ

**บรรทัด 207**

```ts
const publicAccount = ({ password: _pw, ...a }: MockAccount): User => clone(a)
```

publicAccount: ตัดรหัสผ่านออกก่อนส่งข้อมูลบัญชีให้หน้าเว็บ (ไม่ส่งรหัสผ่านออกไปเด็ดขาด)

**บรรทัด 208**

```ts
const findAccount = (id: string) => db.accounts.find((a) => a.id === id)
```

findAccount: หาบัญชีตามรหัส

**บรรทัด 209**

```ts
const byUsername = (u: string) => db.accounts.find((a) => a.username.toLowerCase() === u.trim().toLowerCase())
```

byUsername: หาบัญชีตาม username (ไม่สนตัวพิมพ์เล็ก/ใหญ่ และช่องว่างหัวท้าย)

**บรรทัด 210**

```ts
const USERNAME_RE = /^[A-Za-z0-9_.-]{3,}$/
```

รูปแบบ username ที่อนุญาต: a-z, 0-9, _ . - อย่างน้อย 3 ตัว

**บรรทัด 212**

```ts
function currentAccount(): MockAccount | null {
```

ฟังก์ชัน currentAccount — ใครล็อกอินอยู่

**บรรทัด 213**

```ts
  const u = ls.get(SESSION_KEY)
```

อ่าน username ที่ล็อกอินไว้

**บรรทัด 214**

```ts
  const a = u ? db.accounts.find((x) => x.username === u && x.active) : undefined
```

หาบัญชีนั้น (ต้องยังใช้งานได้อยู่)

**บรรทัด 215**

```ts
  if (a) return a
```

เจอ ส่งกลับ

**บรรทัด 216**

```ts
  // ไม่บังคับล็อกอิน: ใช้ Super Admin (admin1) เป็นผู้ใช้ปัจจุบัน
```

คอมเมนต์

**บรรทัด 217**

```ts
  return env.authEnabled ? null : (db.accounts.find((x) => x.role === 'SUPER_ADMIN' && x.active) ?? null)
```

ไม่เจอ: ถ้าบังคับล็อกอิน คืน null / ถ้าไม่บังคับ ใช้ Super Admin คนแรก (admin1) เป็นผู้ใช้ปัจจุบันเลย

**บรรทัด 218**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 220–223**

```ts
function device(id: string): Device | null {
  const d = DEVICES.find((x) => x.id === id)
  return d ? { ...d, ...db.devices[id] } : null
}
```

ฟังก์ชัน device: หาอุปกรณ์ตามรหัส แล้วรวมกับค่าที่เคยแก้ไว้ (Model/S/N/ตำแหน่ง) ทับข้อมูลตั้งต้น

**บรรทัด 225**

```ts
const sortRecs = (arr: MockRecord[]) => arr.sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id))
```

sortRecs: เรียง Request ตามวันที่ ถ้าวันเท่ากันเรียงตามรหัส

**บรรทัด 227–236**

```ts
function findRecords(f: { deviceId?: string; cat?: string; createdBy?: string } = {}) {
  return sortRecs(
    db.records.filter(
      (r) =>
        (!f.deviceId || r.deviceId === f.deviceId) &&
        (!f.cat || DEVICES.find((d) => d.id === r.deviceId)?.cat === f.cat) &&
        (!f.createdBy || r.createdBy === f.createdBy),
    ),
  )
}
```

findRecords: กรอง Request ตามอุปกรณ์ / หมวด / ผู้สร้าง (ไม่ระบุข้อไหนถือว่าไม่กรองข้อนั้น) แล้วเรียง

**บรรทัด 237**

```ts
const findRecord = (id: string) => db.records.find((r) => r.id === id)
```

findRecord: หา Request ตามรหัส

**บรรทัด 239–241**

```ts
async function toRecord(r: MockRecord): Promise<MaintenanceRecord> {
  return { ...clone(r), images: await Promise.all(r.images.map(toAttachment)), files: await Promise.all(r.files.map(toAttachment)) }
}
```

toRecord: แปลง Request ในฐานข้อมูลจำลองเป็นแบบที่หน้าเว็บใช้ (แปลงไฟล์แนบทุกไฟล์ให้มีที่อยู่)

**บรรทัด 243–245**

```ts
function toSummary(r: MockRecord): RecordSummary {
  return { id: r.id, date: r.date, status: r.status, service: r.service, location: r.location, device: device(r.deviceId)! }
}
```

toSummary: แปลงเป็นแบบย่อ (ใช้ในตาราง/ปฏิทิน) พร้อมข้อมูลอุปกรณ์

**บรรทัด 247**

```ts
/** ระงับ/ลดบทบาท/ลบ Super Admin คนสุดท้ายไม่ได้ */
```

คอมเมนต์

**บรรทัด 248**

```ts
function assertKeepsSuperAdmin(id: string, next: Partial<MockAccount> | null) {
```

ฟังก์ชัน assertKeepsSuperAdmin: กันไม่ให้ระบบเหลือ Super Admin ที่ใช้งานได้ 0 คน

**บรรทัด 249**

```ts
  const a = findAccount(id)!
```

บัญชีที่กำลังจะเปลี่ยน

**บรรทัด 250**

```ts
  const wasSuper = a.role === 'SUPER_ADMIN' && a.active
```

ตอนนี้เป็น Super Admin ที่ใช้งานอยู่ไหม

**บรรทัด 251**

```ts
  const n = next ? { ...a, ...next } : null
```

หน้าตาหลังเปลี่ยน (null = ถูกลบ)

**บรรทัด 252**

```ts
  const willSuper = !!n && n.role === 'SUPER_ADMIN' && n.active
```

หลังเปลี่ยนยังเป็น Super Admin ที่ใช้งานอยู่ไหม

**บรรทัด 253**

```ts
  const others = db.accounts.filter((x) => x.role === 'SUPER_ADMIN' && x.active && x.id !== id).length
```

นับ Super Admin ที่ใช้งานอยู่คนอื่น

**บรรทัด 254**

```ts
  if (wasSuper && !willSuper && others === 0) throw new Error('ต้องมี Super Admin (ใช้งานอยู่) อย่างน้อย 1 บัญชี')
```

ถ้าคนนี้เป็น Super Admin คนสุดท้ายและกำลังจะไม่ใช่ → แจ้งข้อผิดพลาด

**บรรทัด 255**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 257–259**

```ts
/* =====================================================================
   auth.api
   ===================================================================== */
```

คอมเมนต์หัวกลุ่ม auth.api

**บรรทัด 260**

```ts
export async function login(username: string, password: string): Promise<User | null> {
```

login รับ username และ password

**บรรทัด 261**

```ts
  await delay()
```

รอเล็กน้อย

**บรรทัด 262**

```ts
  const a = byUsername(username)
```

หาบัญชีตาม username

**บรรทัด 263**

```ts
  if (!a || a.password !== password) return null
```

ไม่เจอหรือรหัสไม่ตรง → คืน null (ล็อกอินไม่สำเร็จ)

**บรรทัด 264**

```ts
  if (!a.active) throw new Error('บัญชีนี้ถูกระงับการใช้งาน กรุณาติดต่อ Admin')
```

บัญชีถูกระงับ → แจ้ง "บัญชีนี้ถูกระงับการใช้งาน กรุณาติดต่อ Admin"

**บรรทัด 265**

```ts
  ls.set(SESSION_KEY, a.username)
```

จำว่าคนนี้ล็อกอินอยู่

**บรรทัด 266**

```ts
  return publicAccount(a)
```

ส่งข้อมูลบัญชี (ไม่มีรหัสผ่าน) กลับ

**บรรทัด 267**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 269–271**

```ts
export async function logout(): Promise<void> {
  ls.del(SESSION_KEY)
}
```

logout: ลบสถานะล็อกอิน

**บรรทัด 273–277**

```ts
export async function me(): Promise<User | null> {
  await delay(40)
  const a = currentAccount()
  return a ? publicAccount(a) : null
}
```

me: รอเล็กน้อย แล้วส่งข้อมูลผู้ใช้ปัจจุบัน (หรือ null)

**บรรทัด 279–281**

```ts
/* =====================================================================
   users.api (เดิม accounts)
   ===================================================================== */
```

คอมเมนต์หัวกลุ่ม users.api

**บรรทัด 282–285**

```ts
export async function listUsers(roles?: Role[]): Promise<User[]> {
  await delay()
  return db.accounts.filter((a) => !roles || roles.includes(a.role)).map(publicAccount)
}
```

listUsers: รายชื่อบัญชี กรองตามบทบาทที่ระบุ (ไม่ระบุ = ทุกคน) ตัดรหัสผ่านออก

**บรรทัด 287–291**

```ts
export async function getUser(id: string): Promise<User | null> {
  await delay()
  const a = findAccount(id)
  return a ? publicAccount(a) : null
}
```

getUser: บัญชี 1 คนตามรหัส

**บรรทัด 293**

```ts
export async function createUser(data: UserInput): Promise<string | null> {
```

createUser รับข้อมูลบัญชีใหม่

**บรรทัด 294**

```ts
  await delay()
```

รอเล็กน้อย

**บรรทัด 295**

```ts
  if (!USERNAME_RE.test(data.username ?? '')) throw new Error('Username ต้องยาวอย่างน้อย 3 ตัวอักษร (a-z, 0-9, _ . -)')
```

username ผิดรูปแบบ → แจ้ง

**บรรทัด 296**

```ts
  if (byUsername(data.username)) throw new Error('Username นี้ถูกใช้แล้ว')
```

username ซ้ำ → แจ้ง "Username นี้ถูกใช้แล้ว"

**บรรทัด 297**

```ts
  if (!data.password || data.password.length < 6) throw new Error('รหัสผ่านต้องยาวอย่างน้อย 6 ตัวอักษร')
```

รหัสผ่านสั้นกว่า 6 ตัว → แจ้ง

**บรรทัด 298**

```ts
  const a: MockAccount = {
```

เริ่มสร้างบัญชีใหม่

**บรรทัด 299**

```ts
    id: 'A' + String(db.seq.acc++).padStart(3, '0'),
```

ออกรหัสใหม่ เช่น A012 (นับต่อจากตัวนับ และเติม 0 ข้างหน้าให้ครบ 3 หลัก)

**บรรทัด 300–307**

```ts
    username: data.username.trim(),
    password: data.password,
    role: data.role,
    firstName: data.firstName ?? '',
    lastName: data.lastName ?? '',
    empId: data.empId ?? '',
    jobTitle: data.jobTitle ?? '',
    company: data.company ?? '',
```

ใส่ข้อมูลจากฟอร์ม (ช่องที่ไม่ได้ส่งมาใช้ค่าว่าง)

**บรรทัด 308**

```ts
    avatar: '',
```

ยังไม่มีรูปโปรไฟล์

**บรรทัด 309**

```ts
    active: true,
```

ใช้งานได้ทันที

**บรรทัด 310**

```ts
  }
```

ปิดข้อมูลบัญชี

**บรรทัด 311**

```ts
  db.accounts.push(a)
```

เพิ่มเข้ารายการ

**บรรทัด 312**

```ts
  save()
```

บันทึก

**บรรทัด 313**

```ts
  return a.id
```

ส่งรหัสบัญชีใหม่กลับ

**บรรทัด 314**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 316**

```ts
export async function updateUser(id: string, data: Partial<User>): Promise<void> {
```

updateUser รับรหัสบัญชีและข้อมูลที่แก้

**บรรทัด 317**

```ts
  await delay()
```

รอเล็กน้อย

**บรรทัด 318–319**

```ts
  const a = findAccount(id)
  if (!a) throw new Error('ไม่พบบัญชี')
```

หาบัญชี ไม่เจอ → แจ้ง "ไม่พบบัญชี"

**บรรทัด 320**

```ts
  if (data.username && data.username.toLowerCase() !== a.username.toLowerCase()) {
```

ถ้าเปลี่ยน username เป็นชื่ออื่น...

**บรรทัด 321**

```ts
    if (!USERNAME_RE.test(data.username)) throw new Error('Username ไม่ถูกต้อง')
```

รูปแบบผิด → แจ้ง

**บรรทัด 322**

```ts
    if (byUsername(data.username)) throw new Error('Username นี้ถูกใช้แล้ว')
```

ซ้ำกับคนอื่น → แจ้ง

**บรรทัด 323**

```ts
    if (ls.get(SESSION_KEY) === a.username) ls.set(SESSION_KEY, data.username)
```

ถ้าเป็นคนที่ล็อกอินอยู่ อัปเดตสถานะล็อกอินเป็นชื่อใหม่ด้วย (จะได้ไม่หลุด)

**บรรทัด 324**

```ts
  }
```

ปิดเงื่อนไข

**บรรทัด 325**

```ts
  assertKeepsSuperAdmin(id, data)
```

กันไม่ให้เหลือ Super Admin 0 คน

**บรรทัด 326**

```ts
  Object.assign(a, data, { id: a.id })
```

เขียนข้อมูลใหม่ทับ (แต่ห้ามเปลี่ยนรหัสบัญชี)

**บรรทัด 327**

```ts
  save()
```

บันทึก

**บรรทัด 328**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 330–332**

```ts
export async function suspendUser(id: string): Promise<void> {
  await updateUser(id, { active: false })
}
```

suspendUser: แก้บัญชีให้ใช้งานไม่ได้

**บรรทัด 334–336**

```ts
export async function activateUser(id: string): Promise<void> {
  await updateUser(id, { active: true })
}
```

activateUser: แก้บัญชีให้ใช้งานได้

**บรรทัด 338–345**

```ts
export async function resetPassword(id: string, newPassword: string): Promise<void> {
  await delay()
  if (!newPassword || newPassword.length < 6) throw new Error('รหัสผ่านต้องยาวอย่างน้อย 6 ตัวอักษร')
  const a = findAccount(id)
  if (!a) throw new Error('ไม่พบบัญชี')
  a.password = newPassword
  save()
}
```

resetPassword: รหัสใหม่ต้องยาวอย่างน้อย 6 ตัว / หาบัญชี / ตั้งรหัสใหม่ / บันทึก

**บรรทัด 347–353**

```ts
export async function deleteUser(id: string): Promise<void> {
  await delay()
  if (!findAccount(id)) throw new Error('ไม่พบบัญชี')
  assertKeepsSuperAdmin(id, null)
  db.accounts = db.accounts.filter((x) => x.id !== id)
  save()
}
```

deleteUser: หาบัญชี / กันไม่ให้ลบ Super Admin คนสุดท้าย / เอาออกจากรายการ / บันทึก

**บรรทัด 355–357**

```ts
/* =====================================================================
   equipment.api (เดิม devices)
   ===================================================================== */
```

คอมเมนต์หัวกลุ่ม equipment.api

**บรรทัด 358–360**

```ts
export async function listCategories(): Promise<{ key: DeviceCategory; label: string }[]> {
  return clone(CATEGORIES)
}
```

listCategories: ส่งรายชื่อหมวด (สำเนา)

**บรรทัด 362–365**

```ts
export async function listEquipment(cat?: DeviceCategory): Promise<Device[]> {
  await delay()
  return DEVICES.filter((d) => !cat || d.cat === cat).map((d) => device(d.id)!)
}
```

listEquipment: อุปกรณ์ทั้งหมดหรือเฉพาะหมวด (รวมค่าที่เคยแก้ไว้)

**บรรทัด 367–370**

```ts
export async function getEquipment(id: string): Promise<Device | null> {
  await delay()
  return device(id)
}
```

getEquipment: อุปกรณ์ 1 ตัว

**บรรทัด 372–376**

```ts
export async function updateEquipment(id: string, data: Partial<Pick<Device, 'model' | 'sn' | 'location'>>): Promise<void> {
  await delay()
  db.devices[id] = { ...db.devices[id], ...data }
  save()
}
```

updateEquipment: เก็บค่าที่แก้ (Model/S/N/ตำแหน่ง) แยกไว้ใน db.devices แล้วบันทึก — ข้อมูลตั้งต้นของอุปกรณ์ไม่ถูกแก้

**บรรทัด 378–380**

```ts
export async function getServiceOptions(deviceId: string): Promise<string[]> {
  return serviceOptions(deviceId)
}
```

getServiceOptions: ตัวเลือกบริการของอุปกรณ์ (จาก seed.ts)

**บรรทัด 382–385**

```ts
export async function getInspectionForm(formType: FormType): Promise<InspectionField[]> {
  await delay(40)
  return clone(FORMS[formType] ?? [])
}
```

getInspectionForm: หัวข้อแบบฟอร์มตรวจตามชนิด (ไม่มีคืนรายการว่าง)

**บรรทัด 387–389**

```ts
/* =====================================================================
   inspections.api — Request (เดิม records)
   ===================================================================== */
```

คอมเมนต์หัวกลุ่ม Request

**บรรทัด 390–393**

```ts
export async function listRecords(filter?: { deviceId?: string; cat?: string }): Promise<MaintenanceRecord[]> {
  await delay()
  return Promise.all(findRecords(filter).map(toRecord))
}
```

listRecords: Request ตามเงื่อนไข แปลงให้หน้าเว็บใช้

**บรรทัด 395–399**

```ts
export async function getRecord(id: string): Promise<MaintenanceRecord | null> {
  await delay()
  const r = findRecord(id)
  return r ? toRecord(r) : null
}
```

getRecord: Request 1 รายการ

**บรรทัด 401**

```ts
/** รายการที่ใกล้วันนี้ที่สุด (เท่ากันเลือกอันที่ผ่านมาแล้ว) */
```

คอมเมนต์

**บรรทัด 402**

```ts
export async function getNearestRecord(deviceId: string): Promise<MaintenanceRecord | null> {
```

getNearestRecord: หา Request ของอุปกรณ์ที่วันที่ใกล้วันนี้ที่สุด

**บรรทัด 403**

```ts
  await delay()
```

รอเล็กน้อย

**บรรทัด 404**

```ts
  const list = findRecords({ deviceId })
```

Request ทั้งหมดของอุปกรณ์นี้

**บรรทัด 405**

```ts
  if (!list.length) return null
```

ไม่มีเลย คืน null

**บรรทัด 406**

```ts
  const t = parseYmd(todayStr()).getTime()
```

เวลาของวันนี้ (เป็นตัวเลข)

**บรรทัด 407–411**

```ts
  const best = list.reduce((b, r) => {
    const dr = Math.abs(parseYmd(r.date).getTime() - t)
    const db_ = Math.abs(parseYmd(b.date).getTime() - t)
    return dr < db_ || (dr === db_ && r.date < b.date) ? r : b
  })
```

ไล่หาตัวที่ห่างจากวันนี้น้อยที่สุด — ถ้าห่างเท่ากัน เลือกตัวที่วันที่มาก่อน (ที่ผ่านมาแล้ว)

**บรรทัด 412**

```ts
  return toRecord(best)
```

ส่งตัวที่ได้กลับ

**บรรทัด 413**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 415**

```ts
/** แจ้งเตือน: งานที่ยังไม่เสร็จภายใน 30 วันข้างหน้า + งานที่เลยกำหนดแล้วยังไม่เสร็จ */
```

คอมเมนต์: กฎแจ้งเตือน

**บรรทัด 416**

```ts
function notifications(): NotificationItem[] {
```

ฟังก์ชัน notifications — สร้างรายการแจ้งเตือน

**บรรทัด 417**

```ts
  const t = parseYmd(todayStr()).getTime()
```

เวลาของวันนี้

**บรรทัด 418**

```ts
  const out: NotificationItem[] = []
```

เตรียมรายการว่าง

**บรรทัด 419**

```ts
  for (const r of findRecords()) {
```

วนทุก Request

**บรรทัด 420**

```ts
    const diff = Math.round((parseYmd(r.date).getTime() - t) / 86400000)
```

คำนวณว่าอีกกี่วัน (86,400,000 มิลลิวินาที = 1 วัน; ติดลบ = เลยมาแล้ว)

**บรรทัด 421**

```ts
    const open = r.status === 'รอดำเนินการ' || r.status === 'กำลังดำเนินการ'
```

งานยังไม่จบไหม (รอดำเนินการ หรือ กำลังดำเนินการ)

**บรรทัด 422**

```ts
    if ((diff >= 0 && diff <= 30 && open) || (diff < 0 && open)) {
```

ถ้ายังไม่จบ และอยู่ภายใน 30 วันข้างหน้า หรือเลยกำหนดแล้ว...

**บรรทัด 423**

```ts
      out.push({ recordId: r.id, date: r.date, diff, status: r.status, service: r.service, device: device(r.deviceId)! })
```

...เพิ่มเข้ารายการแจ้งเตือน

**บรรทัด 424–427**

```ts
    }
  }
  return out
}
```

ปิดเงื่อนไข ปิดการวน ส่งรายการกลับ และปิดฟังก์ชัน

**บรรทัด 429–432**

```ts
export async function getUpcoming(): Promise<NotificationItem[]> {
  await delay()
  return notifications().filter((n) => n.diff >= 0)
}
```

getUpcoming: เฉพาะรายการแจ้งเตือนที่ยังไม่เลยกำหนด (ใช้ในหน้า Home)

**บรรทัด 434**

```ts
export async function createRecord(data: RecordInput): Promise<string | null> {
```

createRecord รับข้อมูล Request ใหม่

**บรรทัด 435**

```ts
  await delay()
```

รอเล็กน้อย

**บรรทัด 436–437**

```ts
  const dev = device(data.deviceId)
  if (!dev) throw new Error('ไม่พบอุปกรณ์')
```

หาอุปกรณ์ ไม่เจอ → แจ้ง "ไม่พบอุปกรณ์"

**บรรทัด 438**

```ts
  const empty = (): SignatureBlock => ({ company: '', name: '', signature: '', date: '' })
```

ฟังก์ชันย่อสร้างช่องผู้ลงนามว่าง

**บรรทัด 439**

```ts
  const r: MockRecord = {
```

เริ่มสร้าง Request ใหม่

**บรรทัด 440**

```ts
    id: 'R' + String(db.seq.rec++).padStart(4, '0'),
```

ออกรหัสใหม่ เช่น R0042

**บรรทัด 441–442**

```ts
    deviceId: data.deviceId,
    date: data.date,
```

อุปกรณ์และวันที่

**บรรทัด 443**

```ts
    status: 'รอดำเนินการ',
```

สถานะเริ่มต้น "รอดำเนินการ"

**บรรทัด 444–445**

```ts
    service: data.service ?? '',
    description: data.description ?? '',
```

บริการ และรายละเอียด (ไม่ส่งมาใช้ค่าว่าง)

**บรรทัด 446**

```ts
    location: data.location || dev.location,
```

ตำแหน่ง — ไม่ได้กรอกใช้ตำแหน่งของอุปกรณ์

**บรรทัด 447–448**

```ts
    servicePerson: empty(),
    customer: empty(),
```

ผู้ลงนามทั้งสองฝั่งว่าง

**บรรทัด 449**

```ts
    inspection: {},
```

แบบฟอร์มตรวจว่าง

**บรรทัด 450–451**

```ts
    images: [],
    files: [],
```

ยังไม่มีรูปและเอกสาร

**บรรทัด 452**

```ts
    createdBy: currentAccount()?.username ?? '',
```

ผู้สร้าง = คนที่ล็อกอินอยู่

**บรรทัด 453**

```ts
    createdAt: Date.now(),
```

เวลาที่สร้าง

**บรรทัด 454**

```ts
  }
```

ปิดข้อมูล

**บรรทัด 455–457**

```ts
  db.records.push(r)
  save()
  return r.id
```

เพิ่มเข้ารายการ บันทึก และส่งรหัสกลับ

**บรรทัด 458**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 460**

```ts
export async function updateRecordSection(id: string, section: RecordSection, data: unknown): Promise<void> {
```

updateRecordSection รับรหัส ชื่อส่วน และข้อมูลใหม่

**บรรทัด 461**

```ts
  await delay()
```

รอเล็กน้อย

**บรรทัด 462–463**

```ts
  const r = findRecord(id)
  if (!r) throw new Error('ไม่พบรายการ')
```

หา Request ไม่เจอ → แจ้ง

**บรรทัด 464**

```ts
  if (section === 'request') Object.assign(r, data as Partial<MaintenanceRecord>, { id: r.id })
```

ส่วน request → เขียนทับช่องที่ส่งมา (ห้ามเปลี่ยนรหัส)

**บรรทัด 465**

```ts
  else if (section === 'inspection') r.inspection = clone(data as MockRecord['inspection'])
```

ส่วน inspection → แทนค่าแบบฟอร์มทั้งหมด

**บรรทัด 466**

```ts
  else if (section === 'service') r.servicePerson = clone(data as SignatureBlock)
```

ส่วน service → แทนผู้ลงนามฝั่งช่าง

**บรรทัด 467**

```ts
  else r.customer = clone(data as SignatureBlock)
```

นอกนั้น (customer) → แทนผู้ลงนามฝั่งลูกค้า

**บรรทัด 468**

```ts
  save()
```

บันทึก

**บรรทัด 469**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 471–475**

```ts
export async function duplicateRecord(id: string, date: string): Promise<string | null> {
  const r = findRecord(id)
  if (!r) return null
  return createRecord({ deviceId: r.deviceId, date, service: r.service, description: r.description, location: r.location })
}
```

duplicateRecord: หา Request ต้นฉบับ แล้วสร้างใหม่ในวันที่เลือก โดยคัดลอกบริการ รายละเอียด ตำแหน่ง

**บรรทัด 477–479**

```ts
export async function markCompleted(id: string): Promise<void> {
  await updateRecordSection(id, 'request', { status: 'เสร็จสิ้น' })
}
```

markCompleted: แก้สถานะเป็น "เสร็จสิ้น"

**บรรทัด 481–485**

```ts
export async function exportRecord(id: string, _format: string): Promise<Blob | null> {
  const r = findRecord(id)
  if (!r) return null
  return new Blob([JSON.stringify({ ...r, device: device(r.deviceId) }, null, 2)], { type: 'application/json' })
}
```

exportRecord: แปลง Request + อุปกรณ์เป็นไฟล์ JSON (ยังไม่สนรูปแบบที่ขอ)

**บรรทัด 487–494**

```ts
export async function deleteRecord(id: string): Promise<void> {
  await delay()
  const r = findRecord(id)
  if (!r) return
  for (const a of [...r.images, ...r.files]) if (a.src === 'blob') await blobs.del(a.id)
  db.records = db.records.filter((x) => x.id !== id)
  save()
}
```

deleteRecord: หา Request / ลบไฟล์อัปโหลดทั้งหมดของมันจาก IndexedDB / เอาออกจากรายการ / บันทึก

**บรรทัด 496–498**

```ts
/* =====================================================================
   inspections.api — My Request
   ===================================================================== */
```

คอมเมนต์หัวกลุ่ม My Request

**บรรทัด 499–503**

```ts
export async function listMyRequests(): Promise<RecordSummary[]> {
  await delay()
  const u = currentAccount()
  return u ? findRecords({ createdBy: u.username }).map(toSummary) : []
}
```

listMyRequests: Request ที่ผู้ใช้ปัจจุบันสร้าง (แบบย่อ) ถ้าไม่มีใครล็อกอินคืนรายการว่าง

**บรรทัด 505–507**

```ts
export async function createMyRequest(data: RecordInput): Promise<string | null> {
  return createRecord(data)
}
```

createMyRequest: ใช้ createRecord เหมือนกัน

**บรรทัด 509–511**

```ts
/* =====================================================================
   profile.api
   ===================================================================== */
```

คอมเมนต์หัวกลุ่ม profile.api

**บรรทัด 512–514**

```ts
export async function getProfile(): Promise<User | null> {
  return me()
}
```

getProfile: เหมือน me

**บรรทัด 516–522**

```ts
export async function updateProfile(data: Partial<Pick<User, 'firstName' | 'lastName' | 'empId' | 'jobTitle'>>): Promise<void> {
  await delay()
  const u = currentAccount()
  if (!u) throw new Error('ยังไม่ได้เข้าสู่ระบบ')
  Object.assign(u, data)
  save()
}
```

updateProfile: ต้องล็อกอินอยู่ แล้วเขียนข้อมูลใหม่ทับบัญชีตัวเอง บันทึก

**บรรทัด 524–529**

```ts
export async function uploadAvatar(file: Blob): Promise<void> {
  const u = currentAccount()
  if (!u) throw new Error('ยังไม่ได้เข้าสู่ระบบ')
  u.avatar = await blobToDataUrl(file)
  save()
}
```

uploadAvatar: ต้องล็อกอินอยู่ แปลงรูปเป็นข้อความเก็บในบัญชี บันทึก

**บรรทัด 531**

```ts
export async function changePassword(oldPassword: string, newPassword: string): Promise<void> {
```

changePassword รับรหัสเดิมและรหัสใหม่

**บรรทัด 532**

```ts
  await delay()
```

รอเล็กน้อย

**บรรทัด 533–534**

```ts
  const u = currentAccount()
  if (!u) throw new Error('ยังไม่ได้เข้าสู่ระบบ')
```

ต้องล็อกอินอยู่

**บรรทัด 535**

```ts
  if (u.password !== oldPassword) throw new Error('รหัสผ่านปัจจุบันไม่ถูกต้อง')
```

รหัสเดิมไม่ตรง → แจ้ง "รหัสผ่านปัจจุบันไม่ถูกต้อง"

**บรรทัด 536**

```ts
  if (newPassword.length < 6) throw new Error('รหัสผ่านต้องยาวอย่างน้อย 6 ตัวอักษร')
```

รหัสใหม่สั้นกว่า 6 ตัว → แจ้ง

**บรรทัด 537–538**

```ts
  u.password = newPassword
  save()
```

ตั้งรหัสใหม่ และบันทึก

**บรรทัด 539**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 541–543**

```ts
/* =====================================================================
   notifications.api
   ===================================================================== */
```

คอมเมนต์หัวกลุ่ม notifications.api

**บรรทัด 544–547**

```ts
export async function listNotifications(): Promise<NotificationItem[]> {
  await delay()
  return notifications()
}
```

listNotifications: รายการแจ้งเตือนทั้งหมด (ใกล้ถึงกำหนด + เลยกำหนด)

**บรรทัด 549–551**

```ts
/* =====================================================================
   inspections.api — ปฏิทิน
   ===================================================================== */
```

คอมเมนต์หัวกลุ่มปฏิทิน

**บรรทัด 552–558**

```ts
export async function getCalendarMonth(year: number, month: number, deviceId?: string): Promise<RecordSummary[]> {
  await delay()
  const prefix = `${year}-${pad2(month)}-`
  return findRecords({ deviceId })
    .filter((r) => r.date.startsWith(prefix))
    .map(toSummary)
}
```

getCalendarMonth: Request ของเดือนนั้น (วันที่ขึ้นต้นด้วย "ปี-เดือน-") แบบย่อ กรองอุปกรณ์ได้

**บรรทัด 560–565**

```ts
export async function getCalendarDay(date: string, deviceId?: string): Promise<RecordSummary[]> {
  await delay()
  return findRecords({ deviceId })
    .filter((r) => r.date === date)
    .map(toSummary)
}
```

getCalendarDay: Request ของวันนั้นพอดี แบบย่อ

**บรรทัด 567–569**

```ts
/* =====================================================================
   attachments.api
   ===================================================================== */
```

คอมเมนต์หัวกลุ่ม attachments.api

**บรรทัด 570**

```ts
const listOf = (r: MockRecord, kind: AttachmentKind) => (kind === 'image' ? r.images : r.files)
```

listOf: เลือกรายการรูปหรือรายการเอกสารของ Request ตามชนิด

**บรรทัด 572–577**

```ts
export async function listAttachments(recordId: string, kind?: AttachmentKind): Promise<Attachment[]> {
  const r = findRecord(recordId)
  if (!r) return []
  const list = kind ? listOf(r, kind) : [...r.images, ...r.files]
  return Promise.all(list.map(toAttachment))
}
```

listAttachments: ไฟล์แนบของ Request (เฉพาะชนิด หรือทั้งหมด) แปลงให้มีที่อยู่

**บรรทัด 579**

```ts
export async function uploadAttachment(recordId: string, kind: AttachmentKind, file: File): Promise<void> {
```

uploadAttachment รับรหัส Request ชนิด และไฟล์

**บรรทัด 580–581**

```ts
  const r = findRecord(recordId)
  if (!r) throw new Error('ไม่พบรายการ')
```

หา Request ไม่เจอ → แจ้ง

**บรรทัด 582–584**

```ts
  let blob: Blob = file
  let name = file.name
  let mime = file.type
```

เริ่มจากไฟล์ ชื่อ และชนิดเดิม

**บรรทัด 585–593**

```ts
  if (kind === 'image') {
    try {
      blob = await downscaleImage(file)
      name = name.replace(/\.[^.]+$/, '') + '.jpg'
      mime = 'image/jpeg'
    } catch {
      /* ย่อไม่ได้ -> ใช้ไฟล์เดิม */
    }
  }
```

ถ้าเป็นรูป ลองย่อรูปเป็น JPEG (เปลี่ยนนามสกุลเป็น .jpg) ถ้าย่อไม่ได้ใช้ไฟล์เดิม

**บรรทัด 594**

```ts
  const id = 'U' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
```

ออกรหัสไฟล์ใหม่แบบสุ่ม (ขึ้นต้นด้วย U)

**บรรทัด 595**

```ts
  await blobs.put(id, blob)
```

เก็บไฟล์ลง IndexedDB

**บรรทัด 596**

```ts
  listOf(r, kind).push({ id, name, mime: mime || blob.type || 'application/octet-stream', size: blob.size, src: 'blob' })
```

เพิ่มข้อมูลไฟล์ (รหัส ชื่อ ชนิด ขนาด แหล่ง = blob) เข้ารายการของ Request

**บรรทัด 597–598**

```ts
  save()
}
```

บันทึก และปิดฟังก์ชัน

**บรรทัด 600–604**

```ts
export async function downloadAttachment(recordId: string, attachmentId: string): Promise<Blob | null> {
  const r = findRecord(recordId)
  const a = r && [...r.images, ...r.files].find((x) => x.id === attachmentId)
  return a ? attachmentBlob(a) : null
}
```

downloadAttachment: หาไฟล์แนบใน Request แล้วส่งเนื้อไฟล์กลับ

**บรรทัด 606–609**

```ts
export async function downloadAllZip(_recordId: string, _kind: AttachmentKind): Promise<Blob | null> {
  // หน้าเว็บรวม zip เองจาก downloadAttachment
  return null
}
```

downloadAllZip: คืน null — หน้าเว็บรวม zip เองจากการดาวน์โหลดทีละไฟล์

**บรรทัด 611**

```ts
export async function deleteAttachment(recordId: string, attachmentId: string): Promise<void> {
```

deleteAttachment รับรหัส Request และรหัสไฟล์

**บรรทัด 612**

```ts
  await delay()
```

รอเล็กน้อย

**บรรทัด 613–614**

```ts
  const r = findRecord(recordId)
  if (!r) return
```

หา Request ไม่เจอก็จบ

**บรรทัด 615**

```ts
  for (const list of [r.images, r.files]) {
```

ดูทั้งรายการรูปและรายการเอกสาร

**บรรทัด 616**

```ts
    const i = list.findIndex((a) => a.id === attachmentId)
```

หาตำแหน่งของไฟล์

**บรรทัด 617**

```ts
    if (i >= 0) {
```

ถ้าเจอ...

**บรรทัด 618–623**

```ts
      if (list[i].src === 'blob') {
        await blobs.del(attachmentId)
        const url = objectUrls.get(attachmentId)
        if (url) URL.revokeObjectURL(url)
        objectUrls.delete(attachmentId)
      }
```

ถ้าเป็นไฟล์อัปโหลด ลบจาก IndexedDB และคืนหน่วยความจำของที่อยู่ชั่วคราว

**บรรทัด 624**

```ts
      list.splice(i, 1)
```

เอาออกจากรายการ

**บรรทัด 625–628**

```ts
    }
  }
  save()
}
```

ปิดเงื่อนไข ปิดการวน บันทึก และปิดฟังก์ชัน
