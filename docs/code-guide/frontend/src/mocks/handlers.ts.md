# `frontend/src/mocks/handlers.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/mocks/`](README.md) · ไฟล์จริง: [`frontend/src/mocks/handlers.ts`](../../../../../frontend/src/mocks/handlers.ts)

## ไฟล์นี้ทำอะไร

"backend ปลอม" ที่ทำงานในเบราว์เซอร์ทั้งหมด ใช้ระหว่างที่ยังไม่มี backend จริง (เปิดด้วย VITE_USE_MOCK=true)
ทุกฟังก์ชันในไฟล์ api/ จะมาเรียกฟังก์ชันชื่อเดียวกันที่นี่
ข้อมูลเก็บใน localStorage ของเบราว์เซอร์ (แก้แล้วยังอยู่หลังรีเฟรช แต่เห็นเฉพาะเครื่องนั้น) ส่วนไฟล์ที่อัปโหลดเก็บใน IndexedDB
เมื่อต่อ backend จริงแล้ว ลบไฟล์นี้ทิ้งได้ทั้งโฟลเดอร์

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/api/inspections.api.ts`](../api/inspections.api.ts.md)
- [`frontend/src/api/users.api.ts`](../api/users.api.ts.md)
- [`frontend/src/config/env.ts`](../config/env.ts.md)
- [`frontend/src/constants/categories.ts`](../constants/categories.ts.md)
- [`frontend/src/constants/manage.ts`](../constants/manage.ts.md)
- [`frontend/src/mocks/seed.ts`](seed.ts.md)
- [`frontend/src/types/attachment.ts`](../types/attachment.ts.md)
- [`frontend/src/types/device.ts`](../types/device.ts.md)
- [`frontend/src/types/notification.ts`](../types/notification.ts.md)
- [`frontend/src/types/record.ts`](../types/record.ts.md)
- [`frontend/src/types/user.ts`](../types/user.ts.md)
- [`frontend/src/utils/date.ts`](../utils/date.ts.md)
- [`frontend/src/utils/file.ts`](../utils/file.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/api/attachments.api.ts`](../api/attachments.api.ts.md)
- [`frontend/src/api/auth.api.ts`](../api/auth.api.ts.md)
- [`frontend/src/api/equipment.api.ts`](../api/equipment.api.ts.md)
- [`frontend/src/api/inspections.api.ts`](../api/inspections.api.ts.md)
- [`frontend/src/api/notifications.api.ts`](../api/notifications.api.ts.md)
- [`frontend/src/api/profile.api.ts`](../api/profile.api.ts.md)
- [`frontend/src/api/users.api.ts`](../api/users.api.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1–7**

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

**บรรทัด 8**

```ts
import { CATEGORIES } from '../constants/categories'
```

ดึงรายชื่อหมวดอุปกรณ์

**บรรทัด 9**

```ts
import { env } from '../config/env'
```

ดึงค่าตั้ง (ดูว่าบังคับล็อกอินไหม)

**บรรทัด 10**

```ts
import { isAdminRole } from '../constants/manage'
```

ดึงตัวช่วยตรวจว่าบทบาทเป็น Admin / Super Admin ไหม

**บรรทัด 11**

```ts
import type { User, Role } from '../types/user'
```

ดึงนิยามผู้ใช้และบทบาท

**บรรทัด 12**

```ts
import type { Attachment, AttachmentKind } from '../types/attachment'
```

ดึงนิยามไฟล์แนบ

**บรรทัด 13**

```ts
import type { Device, DeviceCategory, FormType, InspectionField } from '../types/device'
```

ดึงนิยามอุปกรณ์ หมวด ชนิดแบบฟอร์ม และหัวข้อแบบฟอร์ม

**บรรทัด 14**

```ts
import type { NotificationItem } from '../types/notification'
```

ดึงนิยามรายการแจ้งเตือน

**บรรทัด 15**

```ts
import type { MaintenanceRecord, RecordSection, RecordSummary, SignatureBlock } from '../types/record'
```

ดึงนิยาม Request และที่เกี่ยวข้อง

**บรรทัด 16**

```ts
import { pad2, parseYmd, todayStr } from '../utils/date'
```

ดึงตัวช่วยวันที่

**บรรทัด 17**

```ts
import { blobToDataUrl, downscaleImage } from '../utils/file'
```

ดึงตัวช่วยแปลงไฟล์เป็นข้อความ และย่อรูป

**บรรทัด 18**

```ts
import type { UserInput } from '../api/users.api'
```

ดึงนิยามข้อมูลตอนเพิ่มบัญชี

**บรรทัด 19**

```ts
import type { RecordInput } from '../api/inspections.api'
```

ดึงนิยามข้อมูลตอนสร้าง Request

**บรรทัด 20**

```ts
import { buildSeed, DEVICES, FORMS, serviceOptions, type MockAccount, type MockAttachment, type MockDb, type MockRecord } from './seed'
```

ดึงข้อมูลตั้งต้นจาก seed.ts: ตัวสร้างฐานข้อมูลเริ่มต้น รายชื่ออุปกรณ์ แบบฟอร์มตรวจ ตัวเลือกบริการ และนิยามข้อมูลในฐานข้อมูลจำลอง

**บรรทัด 22**

```ts
const DB_KEY = 'bms.mock.db.v3' // v3: บทบาทเป็น SUPER_ADMIN / ADMIN / TECHNICIAN / VIEWER
```

ชื่อที่ใช้เก็บฐานข้อมูลจำลองใน localStorage (รุ่น v3 — บทบาทแบบใหม่)

**บรรทัด 23**

```ts
const OLD_DB_KEY = 'bms.mock.db.v2' // v2: ค่าสถานะเป็นภาษาไทย, บทบาทแบบเดิม admin(level) / tech / user
```

ชื่อของรุ่นเก่า v2 (ใช้ตอนย้ายข้อมูล)

**บรรทัด 24**

```ts
const SESSION_KEY = 'bms.mock.session'
```

ชื่อที่ใช้เก็บว่าใครล็อกอินอยู่

**บรรทัด 26**

```ts
/** หน่วงเวลาเล็กน้อยให้เห็นสถานะ "กำลังโหลด" เหมือนเรียก server จริง */
```

คอมเมนต์

**บรรทัด 27**

```ts
const delay = (ms = 120) => new Promise((r) => setTimeout(r, ms))
```

ฟังก์ชัน delay: รอสักครู่ (ค่าเริ่มต้น 0.12 วินาที) — ทำให้เห็นสถานะ "กำลังโหลด" เหมือนเรียก server จริง

**บรรทัด 28**

```ts
const clone = <T,>(v: T): T => structuredClone(v)
```

ฟังก์ชัน clone: คัดลอกข้อมูลทั้งก้อน (ส่งสำเนาออกไป กันหน้าเว็บแก้ข้อมูลในฐานข้อมูลจำลองโดยตรง)

**บรรทัด 30**

```ts
/* ---------- localStorage (กันกรณีถูกบล็อก) ---------- */
```

คอมเมนต์: ตัวช่วย localStorage ที่กันพังเมื่อเบราว์เซอร์ห้ามใช้ (เช่น โหมดส่วนตัวบางแบบ)

**บรรทัด 31**

```ts
const memLs: Record<string, string> = {}
```

ที่เก็บสำรองในหน่วยความจำ (หายเมื่อรีเฟรช)

**บรรทัด 32**

```ts
const ls = {
```

เริ่มตัวช่วย ls

**บรรทัด 33–39**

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

**บรรทัด 40–46**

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

**บรรทัด 47–53**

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

**บรรทัด 54**

```ts
}
```

ปิดตัวช่วย

**บรรทัด 56**

```ts
let db: MockDb = load()
```

โหลดฐานข้อมูลจำลองเก็บไว้ในตัวแปร db (ทำครั้งเดียวตอนไฟล์ถูกโหลด)

**บรรทัด 58**

```ts
function load(): MockDb {
```

ฟังก์ชัน load — อ่านฐานข้อมูลจำลอง

**บรรทัด 59**

```ts
  try {
```

เริ่มลองทำ

**บรรทัด 60**

```ts
    const raw = ls.get(DB_KEY)
```

อ่านข้อความที่เก็บไว้ (รุ่น v3)

**บรรทัด 61–64**

```ts
    if (raw) {
      const d = JSON.parse(raw) as MockDb
      if (Array.isArray(d.accounts) && Array.isArray(d.records)) return d
    }
```

ถ้ามี แปลงข้อความกลับเป็นข้อมูล และถ้ามีรายการบัญชีและ Request ครบ ใช้ข้อมูลนี้เลย

**บรรทัด 65**

```ts
    // ย้ายข้อมูลจาก v2 (เก็บรายการที่ผู้ใช้แก้ไว้) โดยแปลงบทบาทเดิมเป็นบทบาทใหม่
```

คอมเมนต์: ถ้ายังไม่มี v3 ลองย้ายจาก v2

**บรรทัด 66**

```ts
    const old = ls.get(OLD_DB_KEY)
```

อ่านข้อมูลรุ่น v2

**บรรทัด 67–69**

```ts
    if (old) {
      const d = JSON.parse(old) as MockDb
      if (Array.isArray(d.accounts) && Array.isArray(d.records)) {
```

ถ้ามีและถูกต้อง...

**บรรทัด 70**

```ts
        d.accounts = d.accounts.map((a) => ({ ...a, role: migrateRole(a as unknown as { role: string; level?: number }) }))
```

แปลงบทบาทของทุกบัญชีเป็นแบบใหม่

**บรรทัด 71**

```ts
        for (const a of d.accounts) delete (a as { level?: number }).level
```

ลบช่อง level (ไม่ใช้แล้ว)

**บรรทัด 72**

```ts
        ls.set(DB_KEY, JSON.stringify(d))
```

บันทึกเป็นรุ่น v3

**บรรทัด 73**

```ts
        ls.del(OLD_DB_KEY)
```

ลบรุ่น v2 ทิ้ง

**บรรทัด 74**

```ts
        return d
```

ใช้ข้อมูลที่ย้ายแล้ว

**บรรทัด 75–76**

```ts
      }
    }
```

ปิดเงื่อนไข

**บรรทัด 77–79**

```ts
  } catch {
    /* ข้อมูลเสีย -> สร้างใหม่ */
  }
```

ถ้าข้อมูลเสีย (อ่านไม่ออก) ไม่ทำอะไร ไปสร้างใหม่ด้านล่าง

**บรรทัด 80**

```ts
  const d = buildSeed()
```

สร้างฐานข้อมูลเริ่มต้นจาก seed.ts

**บรรทัด 81**

```ts
  ls.set(DB_KEY, JSON.stringify(d))
```

บันทึกลง localStorage

**บรรทัด 82**

```ts
  return d
```

ใช้ข้อมูลเริ่มต้น

**บรรทัด 83**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 84**

```ts
const save = () => ls.set(DB_KEY, JSON.stringify(db))
```

ฟังก์ชัน save — บันทึกฐานข้อมูลจำลองทั้งก้อนลง localStorage (เรียกทุกครั้งหลังแก้ข้อมูล)

**บรรทัด 86**

```ts
/** แปลงบทบาทแบบเดิม (mockup) เป็นบทบาทใหม่ — admin L1 → SUPER_ADMIN, admin L2 → ADMIN, tech → TECHNICIAN, user → VIEWER */
```

คอมเมนต์

**บรรทัด 87**

```ts
function migrateRole(a: { role: string; level?: number }): Role {
```

ฟังก์ชัน migrateRole: แปลงบทบาทแบบเดิมเป็นแบบใหม่

**บรรทัด 88**

```ts
  if (a.role === 'admin') return a.level === 1 ? 'SUPER_ADMIN' : 'ADMIN'
```

admin ระดับ 1 → SUPER_ADMIN / admin ระดับอื่น → ADMIN

**บรรทัด 89**

```ts
  if (a.role === 'tech') return 'TECHNICIAN'
```

tech → TECHNICIAN

**บรรทัด 90**

```ts
  if (a.role === 'user') return 'VIEWER'
```

user → VIEWER

**บรรทัด 91**

```ts
  return a.role as Role
```

ถ้าเป็นแบบใหม่อยู่แล้ว ใช้ตามเดิม

**บรรทัด 92**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 94**

```ts
/** ล้างข้อมูลจำลองกลับเป็นชุดเริ่มต้น */
```

คอมเมนต์

**บรรทัด 95**

```ts
export async function resetMockData() {
```

ฟังก์ชัน resetMockData — ล้างทุกอย่างกลับเป็นค่าเริ่มต้น

**บรรทัด 96**

```ts
  await blobs.clear()
```

ลบไฟล์ที่อัปโหลดทั้งหมด

**บรรทัด 97**

```ts
  ls.del(DB_KEY)
```

ลบฐานข้อมูลจำลอง

**บรรทัด 98**

```ts
  ls.del(SESSION_KEY)
```

ลบสถานะล็อกอิน

**บรรทัด 99**

```ts
  db = load()
```

โหลดใหม่ (จะสร้างข้อมูลเริ่มต้นเพราะไม่มีของเดิมแล้ว)

**บรรทัด 100**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 102**

```ts
/* ---------- ไฟล์ที่อัปโหลด (IndexedDB) ---------- */
```

คอมเมนต์: ที่เก็บไฟล์อัปโหลดใน IndexedDB (ฐานข้อมูลในเบราว์เซอร์ที่เก็บไฟล์ใหญ่ได้)

**บรรทัด 103**

```ts
const blobs = (() => {
```

เริ่มสร้างตัวจัดการไฟล์ blobs

**บรรทัด 104**

```ts
  const mem = new Map<string, Blob>()
```

ที่เก็บสำรองในหน่วยความจำ (อ่านเร็ว และใช้แทนถ้า IndexedDB ใช้ไม่ได้)

**บรรทัด 105**

```ts
  let dbp: Promise<IDBDatabase> | null = null
```

การเชื่อมต่อ IndexedDB (เปิดครั้งเดียว ใช้ซ้ำ)

**บรรทัด 106–112**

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

**บรรทัด 113–121**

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

**บรรทัด 122**

```ts
  return {
```

เริ่มส่งคืนชุดคำสั่ง

**บรรทัด 123–126**

```ts
    async put(id: string, b: Blob) {
      mem.set(id, b)
      await tx('readwrite', (s) => s.put(b, id)).catch(() => {})
    },
```

put — เก็บไฟล์: ใส่หน่วยความจำ แล้วเขียน IndexedDB (ถ้าพลาดไม่สนใจ)

**บรรทัด 127–132**

```ts
    async get(id: string) {
      if (mem.has(id)) return mem.get(id)!
      const b = await tx<Blob>('readonly', (s) => s.get(id)).catch(() => undefined)
      if (b) mem.set(id, b)
      return b ?? null
    },
```

get — อ่านไฟล์: มีในหน่วยความจำใช้เลย ไม่งั้นอ่านจาก IndexedDB แล้วจำไว้ ไม่เจอคืน null

**บรรทัด 133–136**

```ts
    async del(id: string) {
      mem.delete(id)
      await tx('readwrite', (s) => s.delete(id)).catch(() => {})
    },
```

del — ลบไฟล์: ลบจากหน่วยความจำและ IndexedDB

**บรรทัด 137–140**

```ts
    async clear() {
      mem.clear()
      await tx('readwrite', (s) => s.clear()).catch(() => {})
    },
```

clear — ลบไฟล์ทั้งหมด

**บรรทัด 141–142**

```ts
  }
})()
```

ปิดชุดคำสั่ง และสั่งสร้างทันที

**บรรทัด 144**

```ts
/* ---------- ไฟล์ตัวอย่าง: ชื่อไฟล์ใน mocks/assets -> URL ---------- */
```

คอมเมนต์: ไฟล์ตัวอย่างในโฟลเดอร์ mocks/assets

**บรรทัด 145**

```ts
const assetFiles = import.meta.glob('./assets/*', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
```

ให้ Vite หาไฟล์ทั้งหมดใน assets และได้ที่อยู่ของแต่ละไฟล์ (สำหรับรูป/เอกสารตัวอย่างใน Request เริ่มต้น)

**บรรทัด 146**

```ts
const SEED_URL: Record<string, string> = {}
```

เตรียมกล่อง ชื่อไฟล์ → ที่อยู่

**บรรทัด 147**

```ts
for (const [path, url] of Object.entries(assetFiles)) SEED_URL[path.replace(/^.*\/|\.[^.]+$/g, '')] = url
```

วนทุกไฟล์ ตัดโฟลเดอร์และนามสกุลออกให้เหลือชื่อเปล่า ๆ (เช่น img_ups) แล้วเก็บคู่กับที่อยู่

**บรรทัด 149**

```ts
const objectUrls = new Map<string, string>()
```

จำที่อยู่ชั่วคราวของไฟล์ที่อัปโหลด (สร้างครั้งเดียวต่อไฟล์)

**บรรทัด 151**

```ts
/** แปลงไฟล์แนบในฐานข้อมูลจำลอง -> Attachment ที่หน้าเว็บใช้ (มี url) */
```

คอมเมนต์

**บรรทัด 152**

```ts
async function toAttachment(a: MockAttachment): Promise<Attachment> {
```

ฟังก์ชัน toAttachment: แปลงข้อมูลไฟล์แนบในฐานข้อมูลจำลอง เป็นแบบที่หน้าเว็บใช้ (มีที่อยู่สำหรับเปิด)

**บรรทัด 153**

```ts
  let url: string | undefined
```

เตรียมที่อยู่

**บรรทัด 154**

```ts
  if (a.src === 'seed') url = SEED_URL[a.key ?? '']
```

ถ้าเป็นไฟล์ตัวอย่าง ใช้ที่อยู่จาก assets

**บรรทัด 155–164**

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

**บรรทัด 165**

```ts
  return { id: a.id, name: a.name, mime: a.mime, size: a.size, url }
```

ส่งข้อมูลไฟล์แนบกลับ (รหัส ชื่อ ชนิด ขนาด ที่อยู่)

**บรรทัด 166**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 168**

```ts
async function attachmentBlob(a: MockAttachment): Promise<Blob | null> {
```

ฟังก์ชัน attachmentBlob: ขอเนื้อไฟล์จริง (ใช้ตอนดาวน์โหลด)

**บรรทัด 169**

```ts
  if (a.src === 'blob') return blobs.get(a.id)
```

ไฟล์อัปโหลด → อ่านจาก IndexedDB

**บรรทัด 170–171**

```ts
  const url = SEED_URL[a.key ?? '']
  if (!url) return null
```

ไฟล์ตัวอย่าง → หาที่อยู่ ถ้าไม่มีคืน null

**บรรทัด 172**

```ts
  const res = await fetch(url)
```

ดึงไฟล์จากที่อยู่

**บรรทัด 173**

```ts
  return res.ok ? new Blob([await res.arrayBuffer()], { type: a.mime }) : null
```

สำเร็จแปลงเป็นไฟล์ ไม่งั้นคืน null

**บรรทัด 174**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 176**

```ts
/* ---------- ตัวช่วย ---------- */
```

คอมเมนต์: ตัวช่วยต่าง ๆ

**บรรทัด 177**

```ts
const publicAccount = ({ password: _pw, ...a }: MockAccount): User => clone(a)
```

publicAccount: ตัดรหัสผ่านออกก่อนส่งข้อมูลบัญชีให้หน้าเว็บ (ไม่ส่งรหัสผ่านออกไปเด็ดขาด)

**บรรทัด 178**

```ts
const findAccount = (id: string) => db.accounts.find((a) => a.id === id)
```

findAccount: หาบัญชีตามรหัส

**บรรทัด 179**

```ts
const byUsername = (u: string) => db.accounts.find((a) => a.username.toLowerCase() === u.trim().toLowerCase())
```

byUsername: หาบัญชีตาม username (ไม่สนตัวพิมพ์เล็ก/ใหญ่ และช่องว่างหัวท้าย)

**บรรทัด 180**

```ts
const USERNAME_RE = /^[A-Za-z0-9_.-]{3,}$/
```

รูปแบบ username ที่อนุญาต: a-z, 0-9, _ . - อย่างน้อย 3 ตัว

**บรรทัด 182**

```ts
function currentAccount(): MockAccount | null {
```

ฟังก์ชัน currentAccount — ใครล็อกอินอยู่

**บรรทัด 183**

```ts
  const u = ls.get(SESSION_KEY)
```

อ่าน username ที่ล็อกอินไว้

**บรรทัด 184**

```ts
  const a = u ? db.accounts.find((x) => x.username === u && x.active) : undefined
```

หาบัญชีนั้น (ต้องยังใช้งานได้อยู่)

**บรรทัด 185**

```ts
  if (a) return a
```

เจอ ส่งกลับ

**บรรทัด 186**

```ts
  // ไม่บังคับล็อกอิน: ใช้ Super Admin (admin1) เป็นผู้ใช้ปัจจุบัน
```

คอมเมนต์

**บรรทัด 187**

```ts
  return env.authEnabled ? null : (db.accounts.find((x) => x.role === 'SUPER_ADMIN' && x.active) ?? null)
```

ไม่เจอ: ถ้าบังคับล็อกอิน คืน null / ถ้าไม่บังคับ ใช้ Super Admin คนแรก (admin1) เป็นผู้ใช้ปัจจุบันเลย

**บรรทัด 188**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 190–193**

```ts
function device(id: string): Device | null {
  const d = DEVICES.find((x) => x.id === id)
  return d ? { ...d, ...db.devices[id] } : null
}
```

ฟังก์ชัน device: หาอุปกรณ์ตามรหัส แล้วรวมกับค่าที่เคยแก้ไว้ (Model/S/N/ตำแหน่ง) ทับข้อมูลตั้งต้น

**บรรทัด 195**

```ts
const sortRecs = (arr: MockRecord[]) => arr.sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id))
```

sortRecs: เรียง Request ตามวันที่ ถ้าวันเท่ากันเรียงตามรหัส

**บรรทัด 197**

```ts
/** ผู้ใช้ปัจจุบันเป็น Admin / Super Admin ไหม */
```

คอมเมนต์

**บรรทัด 198**

```ts
const isAdmin = () => isAdminRole(currentAccount()?.role)
```

ฟังก์ชัน isAdmin: ผู้ใช้ปัจจุบันเป็น Admin / Super Admin ไหม

**บรรทัด 200–201**

```ts
/** ตรวจงานที่ รอการยืนยัน และตั้งยืนยันอัตโนมัติไว้ — ถ้าครบเวลาแล้ว เปลี่ยนเป็น เสร็จสิ้น
 *  (ระบบจริงจะให้ Worker ทำตามเวลา — ข้อมูลจำลองเลยตรวจทุกครั้งที่อ่านรายการแทน) */
```

คอมเมนต์: ตรวจงานที่ รอการยืนยัน ที่ครบเวลายืนยันอัตโนมัติแล้ว (ระบบจริงให้ Worker ทำตามเวลา ข้อมูลจำลองเลยตรวจทุกครั้งที่อ่านรายการแทน)

**บรรทัด 202**

```ts
function sweepAutoConfirm() {
```

ฟังก์ชัน sweepAutoConfirm

**บรรทัด 203**

```ts
  const now = Date.now()
```

เวลาปัจจุบัน

**บรรทัด 204**

```ts
  let changed = false
```

จำว่ามีอะไรเปลี่ยนไหม

**บรรทัด 205**

```ts
  for (const r of db.records) {
```

วนทุก Request

**บรรทัด 206**

```ts
    if (r.status !== 'รอการยืนยัน' || !r.autoConfirmHours || !r.submittedAt) continue
```

ข้ามงานที่ไม่ได้ รอการยืนยัน หรือไม่ได้ตั้งยืนยันอัตโนมัติ หรือไม่มีเวลาส่งงาน

**บรรทัด 207**

```ts
    const due = r.submittedAt + r.autoConfirmHours * 3600e3
```

เวลาครบกำหนด = เวลาส่งงาน + จำนวนชั่วโมง

**บรรทัด 208**

```ts
    if (due <= now) {
```

ถ้าถึงเวลาแล้ว...

**บรรทัด 209**

```ts
      r.status = 'เสร็จสิ้น'
```

เปลี่ยนเป็น เสร็จสิ้น

**บรรทัด 210**

```ts
      r.confirmedBy = 'auto'
```

ผู้ยืนยัน = ระบบ (auto)

**บรรทัด 211**

```ts
      r.confirmedAt = due
```

เวลาที่ยืนยัน = เวลาที่ครบกำหนด

**บรรทัด 212**

```ts
      changed = true
```

จำว่ามีการเปลี่ยน

**บรรทัด 213–214**

```ts
    }
  }
```

ปิดเงื่อนไขและปิดการวน

**บรรทัด 215**

```ts
  if (changed) save()
```

ถ้ามีการเปลี่ยน บันทึก

**บรรทัด 216**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 218**

```ts
function findRecords(f: { deviceId?: string; cat?: string; createdBy?: string } = {}) {
```

findRecords: กรอง Request ตามอุปกรณ์ / หมวด / ผู้สร้าง (ไม่ระบุข้อไหนถือว่าไม่กรองข้อนั้น) แล้วเรียง

**บรรทัด 219**

```ts
  sweepAutoConfirm()
```

ก่อนอ่าน ตรวจยืนยันอัตโนมัติก่อน (รายการจะได้สถานะล่าสุด)

**บรรทัด 220–228**

```ts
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

กรองตามเงื่อนไขแล้วเรียงตามวันที่

**บรรทัด 229–232**

```ts
const findRecord = (id: string) => {
  sweepAutoConfirm()
  return db.records.find((r) => r.id === id)
}
```

findRecord: หา Request ตามรหัส — ตรวจยืนยันอัตโนมัติก่อนเช่นกัน

**บรรทัด 234–236**

```ts
async function toRecord(r: MockRecord): Promise<MaintenanceRecord> {
  return { ...clone(r), images: await Promise.all(r.images.map(toAttachment)), files: await Promise.all(r.files.map(toAttachment)) }
}
```

toRecord: แปลง Request ในฐานข้อมูลจำลองเป็นแบบที่หน้าเว็บใช้ (แปลงไฟล์แนบทุกไฟล์ให้มีที่อยู่)

**บรรทัด 238–240**

```ts
function toSummary(r: MockRecord): RecordSummary {
  return { id: r.id, date: r.date, status: r.status, service: r.service, location: r.location, device: device(r.deviceId)! }
}
```

toSummary: แปลงเป็นแบบย่อ (ใช้ในตาราง/ปฏิทิน) พร้อมข้อมูลอุปกรณ์

**บรรทัด 242**

```ts
/** ระงับ/ลดบทบาท/ลบ Super Admin คนสุดท้ายไม่ได้ */
```

คอมเมนต์

**บรรทัด 243**

```ts
function assertKeepsSuperAdmin(id: string, next: Partial<MockAccount> | null) {
```

ฟังก์ชัน assertKeepsSuperAdmin: กันไม่ให้ระบบเหลือ Super Admin ที่ใช้งานได้ 0 คน

**บรรทัด 244**

```ts
  const a = findAccount(id)!
```

บัญชีที่กำลังจะเปลี่ยน

**บรรทัด 245**

```ts
  const wasSuper = a.role === 'SUPER_ADMIN' && a.active
```

ตอนนี้เป็น Super Admin ที่ใช้งานอยู่ไหม

**บรรทัด 246**

```ts
  const n = next ? { ...a, ...next } : null
```

หน้าตาหลังเปลี่ยน (null = ถูกลบ)

**บรรทัด 247**

```ts
  const willSuper = !!n && n.role === 'SUPER_ADMIN' && n.active
```

หลังเปลี่ยนยังเป็น Super Admin ที่ใช้งานอยู่ไหม

**บรรทัด 248**

```ts
  const others = db.accounts.filter((x) => x.role === 'SUPER_ADMIN' && x.active && x.id !== id).length
```

นับ Super Admin ที่ใช้งานอยู่คนอื่น

**บรรทัด 249**

```ts
  if (wasSuper && !willSuper && others === 0) throw new Error('ต้องมี Super Admin (ใช้งานอยู่) อย่างน้อย 1 บัญชี')
```

ถ้าคนนี้เป็น Super Admin คนสุดท้ายและกำลังจะไม่ใช่ → แจ้งข้อผิดพลาด

**บรรทัด 250**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 252–254**

```ts
/* =====================================================================
   auth.api
   ===================================================================== */
```

คอมเมนต์หัวกลุ่ม auth.api

**บรรทัด 255**

```ts
export async function login(username: string, password: string): Promise<User | null> {
```

login รับ username และ password

**บรรทัด 256**

```ts
  await delay()
```

รอเล็กน้อย

**บรรทัด 257**

```ts
  const a = byUsername(username)
```

หาบัญชีตาม username

**บรรทัด 258**

```ts
  if (!a || a.password !== password) return null
```

ไม่เจอหรือรหัสไม่ตรง → คืน null (ล็อกอินไม่สำเร็จ)

**บรรทัด 259**

```ts
  if (!a.active) throw new Error('บัญชีนี้ถูกระงับการใช้งาน กรุณาติดต่อ Admin')
```

บัญชีถูกระงับ → แจ้ง "บัญชีนี้ถูกระงับการใช้งาน กรุณาติดต่อ Admin"

**บรรทัด 260**

```ts
  ls.set(SESSION_KEY, a.username)
```

จำว่าคนนี้ล็อกอินอยู่

**บรรทัด 261**

```ts
  return publicAccount(a)
```

ส่งข้อมูลบัญชี (ไม่มีรหัสผ่าน) กลับ

**บรรทัด 262**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 264–266**

```ts
export async function logout(): Promise<void> {
  ls.del(SESSION_KEY)
}
```

logout: ลบสถานะล็อกอิน

**บรรทัด 268–272**

```ts
export async function me(): Promise<User | null> {
  await delay(40)
  const a = currentAccount()
  return a ? publicAccount(a) : null
}
```

me: รอเล็กน้อย แล้วส่งข้อมูลผู้ใช้ปัจจุบัน (หรือ null)

**บรรทัด 274–276**

```ts
/* =====================================================================
   users.api (เดิม accounts)
   ===================================================================== */
```

คอมเมนต์หัวกลุ่ม users.api

**บรรทัด 277–280**

```ts
export async function listUsers(roles?: Role[]): Promise<User[]> {
  await delay()
  return db.accounts.filter((a) => !roles || roles.includes(a.role)).map(publicAccount)
}
```

listUsers: รายชื่อบัญชี กรองตามบทบาทที่ระบุ (ไม่ระบุ = ทุกคน) ตัดรหัสผ่านออก

**บรรทัด 282–286**

```ts
export async function getUser(id: string): Promise<User | null> {
  await delay()
  const a = findAccount(id)
  return a ? publicAccount(a) : null
}
```

getUser: บัญชี 1 คนตามรหัส

**บรรทัด 288**

```ts
export async function createUser(data: UserInput): Promise<string | null> {
```

createUser รับข้อมูลบัญชีใหม่

**บรรทัด 289**

```ts
  await delay()
```

รอเล็กน้อย

**บรรทัด 290**

```ts
  if (!USERNAME_RE.test(data.username ?? '')) throw new Error('Username ต้องยาวอย่างน้อย 3 ตัวอักษร (a-z, 0-9, _ . -)')
```

username ผิดรูปแบบ → แจ้ง

**บรรทัด 291**

```ts
  if (byUsername(data.username)) throw new Error('Username นี้ถูกใช้แล้ว')
```

username ซ้ำ → แจ้ง "Username นี้ถูกใช้แล้ว"

**บรรทัด 292**

```ts
  if (!data.password || data.password.length < 6) throw new Error('รหัสผ่านต้องยาวอย่างน้อย 6 ตัวอักษร')
```

รหัสผ่านสั้นกว่า 6 ตัว → แจ้ง

**บรรทัด 293**

```ts
  const a: MockAccount = {
```

เริ่มสร้างบัญชีใหม่

**บรรทัด 294**

```ts
    id: 'A' + String(db.seq.acc++).padStart(3, '0'),
```

ออกรหัสใหม่ เช่น A012 (นับต่อจากตัวนับ และเติม 0 ข้างหน้าให้ครบ 3 หลัก)

**บรรทัด 295–302**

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

**บรรทัด 303**

```ts
    avatar: '',
```

ยังไม่มีรูปโปรไฟล์

**บรรทัด 304**

```ts
    active: true,
```

ใช้งานได้ทันที

**บรรทัด 305**

```ts
  }
```

ปิดข้อมูลบัญชี

**บรรทัด 306**

```ts
  db.accounts.push(a)
```

เพิ่มเข้ารายการ

**บรรทัด 307**

```ts
  save()
```

บันทึก

**บรรทัด 308**

```ts
  return a.id
```

ส่งรหัสบัญชีใหม่กลับ

**บรรทัด 309**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 311**

```ts
export async function updateUser(id: string, data: Partial<User>): Promise<void> {
```

updateUser รับรหัสบัญชีและข้อมูลที่แก้

**บรรทัด 312**

```ts
  await delay()
```

รอเล็กน้อย

**บรรทัด 313–314**

```ts
  const a = findAccount(id)
  if (!a) throw new Error('ไม่พบบัญชี')
```

หาบัญชี ไม่เจอ → แจ้ง "ไม่พบบัญชี"

**บรรทัด 315**

```ts
  if (data.username && data.username.toLowerCase() !== a.username.toLowerCase()) {
```

ถ้าเปลี่ยน username เป็นชื่ออื่น...

**บรรทัด 316**

```ts
    if (!USERNAME_RE.test(data.username)) throw new Error('Username ไม่ถูกต้อง')
```

รูปแบบผิด → แจ้ง

**บรรทัด 317**

```ts
    if (byUsername(data.username)) throw new Error('Username นี้ถูกใช้แล้ว')
```

ซ้ำกับคนอื่น → แจ้ง

**บรรทัด 318**

```ts
    if (ls.get(SESSION_KEY) === a.username) ls.set(SESSION_KEY, data.username)
```

ถ้าเป็นคนที่ล็อกอินอยู่ อัปเดตสถานะล็อกอินเป็นชื่อใหม่ด้วย (จะได้ไม่หลุด)

**บรรทัด 319**

```ts
  }
```

ปิดเงื่อนไข

**บรรทัด 320**

```ts
  assertKeepsSuperAdmin(id, data)
```

กันไม่ให้เหลือ Super Admin 0 คน

**บรรทัด 321**

```ts
  Object.assign(a, data, { id: a.id })
```

เขียนข้อมูลใหม่ทับ (แต่ห้ามเปลี่ยนรหัสบัญชี)

**บรรทัด 322**

```ts
  save()
```

บันทึก

**บรรทัด 323**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 325–327**

```ts
export async function suspendUser(id: string): Promise<void> {
  await updateUser(id, { active: false })
}
```

suspendUser: แก้บัญชีให้ใช้งานไม่ได้

**บรรทัด 329–331**

```ts
export async function activateUser(id: string): Promise<void> {
  await updateUser(id, { active: true })
}
```

activateUser: แก้บัญชีให้ใช้งานได้

**บรรทัด 333–340**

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

**บรรทัด 342–348**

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

**บรรทัด 350–352**

```ts
/* =====================================================================
   equipment.api (เดิม devices)
   ===================================================================== */
```

คอมเมนต์หัวกลุ่ม equipment.api

**บรรทัด 353–355**

```ts
export async function listCategories(): Promise<{ key: DeviceCategory; label: string }[]> {
  return clone(CATEGORIES)
}
```

listCategories: ส่งรายชื่อหมวด (สำเนา)

**บรรทัด 357–360**

```ts
export async function listEquipment(cat?: DeviceCategory): Promise<Device[]> {
  await delay()
  return DEVICES.filter((d) => !cat || d.cat === cat).map((d) => device(d.id)!)
}
```

listEquipment: อุปกรณ์ทั้งหมดหรือเฉพาะหมวด (รวมค่าที่เคยแก้ไว้)

**บรรทัด 362–365**

```ts
export async function getEquipment(id: string): Promise<Device | null> {
  await delay()
  return device(id)
}
```

getEquipment: อุปกรณ์ 1 ตัว

**บรรทัด 367–371**

```ts
export async function updateEquipment(id: string, data: Partial<Pick<Device, 'model' | 'sn' | 'location'>>): Promise<void> {
  await delay()
  db.devices[id] = { ...db.devices[id], ...data }
  save()
}
```

updateEquipment: เก็บค่าที่แก้ (Model/S/N/ตำแหน่ง) แยกไว้ใน db.devices แล้วบันทึก — ข้อมูลตั้งต้นของอุปกรณ์ไม่ถูกแก้

**บรรทัด 373–375**

```ts
export async function getServiceOptions(deviceId: string): Promise<string[]> {
  return serviceOptions(deviceId)
}
```

getServiceOptions: ตัวเลือกบริการของอุปกรณ์ (จาก seed.ts)

**บรรทัด 377–380**

```ts
export async function getInspectionForm(formType: FormType): Promise<InspectionField[]> {
  await delay(40)
  return clone(FORMS[formType] ?? [])
}
```

getInspectionForm: หัวข้อแบบฟอร์มตรวจตามชนิด (ไม่มีคืนรายการว่าง)

**บรรทัด 382–384**

```ts
/* =====================================================================
   inspections.api — Request (เดิม records)
   ===================================================================== */
```

คอมเมนต์หัวกลุ่ม Request

**บรรทัด 385–388**

```ts
export async function listRecords(filter?: { deviceId?: string; cat?: string }): Promise<MaintenanceRecord[]> {
  await delay()
  return Promise.all(findRecords(filter).map(toRecord))
}
```

listRecords: Request ตามเงื่อนไข แปลงให้หน้าเว็บใช้

**บรรทัด 390–394**

```ts
export async function getRecord(id: string): Promise<MaintenanceRecord | null> {
  await delay()
  const r = findRecord(id)
  return r ? toRecord(r) : null
}
```

getRecord: Request 1 รายการ

**บรรทัด 396**

```ts
/** รายการที่ใกล้วันนี้ที่สุด (เท่ากันเลือกอันที่ผ่านมาแล้ว) */
```

คอมเมนต์

**บรรทัด 397**

```ts
export async function getNearestRecord(deviceId: string): Promise<MaintenanceRecord | null> {
```

getNearestRecord: หา Request ของอุปกรณ์ที่วันที่ใกล้วันนี้ที่สุด

**บรรทัด 398**

```ts
  await delay()
```

รอเล็กน้อย

**บรรทัด 399**

```ts
  const list = findRecords({ deviceId })
```

Request ทั้งหมดของอุปกรณ์นี้

**บรรทัด 400**

```ts
  if (!list.length) return null
```

ไม่มีเลย คืน null

**บรรทัด 401**

```ts
  const t = parseYmd(todayStr()).getTime()
```

เวลาของวันนี้ (เป็นตัวเลข)

**บรรทัด 402–406**

```ts
  const best = list.reduce((b, r) => {
    const dr = Math.abs(parseYmd(r.date).getTime() - t)
    const db_ = Math.abs(parseYmd(b.date).getTime() - t)
    return dr < db_ || (dr === db_ && r.date < b.date) ? r : b
  })
```

ไล่หาตัวที่ห่างจากวันนี้น้อยที่สุด — ถ้าห่างเท่ากัน เลือกตัวที่วันที่มาก่อน (ที่ผ่านมาแล้ว)

**บรรทัด 407**

```ts
  return toRecord(best)
```

ส่งตัวที่ได้กลับ

**บรรทัด 408**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 410–411**

```ts
/** แจ้งเตือน: งานที่ยังไม่เสร็จภายใน 30 วันข้างหน้า + งานที่เลยกำหนดแล้วยังไม่เสร็จ
 *  + งานที่ รอการยืนยัน (แสดงเฉพาะบัญชี Admin / Super Admin และขึ้นก่อนรายการอื่น) */
```

คอมเมนต์: กฎแจ้งเตือน — งานยังไม่เสร็จภายใน 30 วันข้างหน้า + งานเลยกำหนด + งาน รอการยืนยัน (เฉพาะ Admin เห็น และขึ้นก่อน)

**บรรทัด 412**

```ts
function notifications(): NotificationItem[] {
```

ฟังก์ชัน notifications — สร้างรายการแจ้งเตือน

**บรรทัด 413**

```ts
  const t = parseYmd(todayStr()).getTime()
```

เวลาของวันนี้

**บรรทัด 414**

```ts
  const admin = isAdmin()
```

ผู้ใช้ปัจจุบันเป็น Admin ไหม

**บรรทัด 415**

```ts
  const review: NotificationItem[] = []
```

รายการ รอการยืนยัน (แยกไว้ ขึ้นก่อน)

**บรรทัด 416**

```ts
  const out: NotificationItem[] = []
```

รายการอื่น

**บรรทัด 417**

```ts
  for (const r of findRecords()) {
```

วนทุก Request

**บรรทัด 418**

```ts
    const diff = Math.round((parseYmd(r.date).getTime() - t) / 86400000)
```

คำนวณว่าอีกกี่วัน (86,400,000 มิลลิวินาที = 1 วัน; ติดลบ = เลยมาแล้ว)

**บรรทัด 419**

```ts
    const item = { recordId: r.id, date: r.date, diff, status: r.status, service: r.service, device: device(r.deviceId)! }
```

สร้างรายการแจ้งเตือน 1 รายการ

**บรรทัด 420–423**

```ts
    if (r.status === 'รอการยืนยัน') {
      if (admin) review.push(item)
      continue
    }
```

ถ้า รอการยืนยัน: ใส่เฉพาะเมื่อผู้ใช้เป็น Admin แล้วข้ามไป (ช่าง / Viewer ไม่เห็น)

**บรรทัด 424**

```ts
    const open = r.status === 'รอดำเนินการ' || r.status === 'กำลังดำเนินการ'
```

งานยังไม่จบไหม (รอดำเนินการ หรือ กำลังดำเนินการ)

**บรรทัด 425**

```ts
    if ((diff >= 0 && diff <= 30 && open) || (diff < 0 && open)) out.push(item)
```

ถ้ายังไม่จบ และอยู่ภายใน 30 วันข้างหน้า หรือเลยกำหนดแล้ว ใส่รายการ

**บรรทัด 426**

```ts
  }
```

ปิดการวน

**บรรทัด 427**

```ts
  return [...review, ...out]
```

ส่งรายการ รอการยืนยัน ก่อน ตามด้วยรายการอื่น

**บรรทัด 428**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 430–433**

```ts
export async function getUpcoming(): Promise<NotificationItem[]> {
  await delay()
  return notifications().filter((n) => n.diff >= 0)
}
```

getUpcoming: เฉพาะรายการแจ้งเตือนที่ยังไม่เลยกำหนด (ใช้ในหน้า Home)

**บรรทัด 435**

```ts
export async function createRecord(data: RecordInput): Promise<string | null> {
```

createRecord รับข้อมูล Request ใหม่

**บรรทัด 436**

```ts
  await delay()
```

รอเล็กน้อย

**บรรทัด 437–438**

```ts
  const dev = device(data.deviceId)
  if (!dev) throw new Error('ไม่พบอุปกรณ์')
```

หาอุปกรณ์ ไม่เจอ → แจ้ง "ไม่พบอุปกรณ์"

**บรรทัด 439**

```ts
  const empty = (): SignatureBlock => ({ company: '', name: '', signature: '', date: '' })
```

ฟังก์ชันย่อสร้างช่องผู้ลงนามว่าง

**บรรทัด 440**

```ts
  const r: MockRecord = {
```

เริ่มสร้าง Request ใหม่

**บรรทัด 441**

```ts
    id: 'R' + String(db.seq.rec++).padStart(4, '0'),
```

ออกรหัสใหม่ เช่น R0042

**บรรทัด 442–443**

```ts
    deviceId: data.deviceId,
    date: data.date,
```

อุปกรณ์และวันที่

**บรรทัด 444**

```ts
    status: 'รอดำเนินการ',
```

สถานะเริ่มต้น "รอดำเนินการ"

**บรรทัด 445–446**

```ts
    service: data.service ?? '',
    description: data.description ?? '',
```

บริการ และรายละเอียด (ไม่ส่งมาใช้ค่าว่าง)

**บรรทัด 447**

```ts
    location: data.location || dev.location,
```

ตำแหน่ง — ไม่ได้กรอกใช้ตำแหน่งของอุปกรณ์

**บรรทัด 448–449**

```ts
    servicePerson: empty(),
    customer: empty(),
```

ผู้ลงนามทั้งสองฝั่งว่าง

**บรรทัด 450**

```ts
    inspection: {},
```

แบบฟอร์มตรวจว่าง

**บรรทัด 451–452**

```ts
    images: [],
    files: [],
```

ยังไม่มีรูปและเอกสาร

**บรรทัด 453**

```ts
    createdBy: currentAccount()?.username ?? '',
```

ผู้สร้าง = คนที่ล็อกอินอยู่

**บรรทัด 454**

```ts
    createdAt: Date.now(),
```

เวลาที่สร้าง

**บรรทัด 455**

```ts
    autoConfirmHours: data.autoConfirmHours || null,
```

เวลายืนยันอัตโนมัติที่ตั้งตอนสร้าง (ไม่ได้ตั้ง = null)

**บรรทัด 456–458**

```ts
    submittedAt: null,
    confirmedBy: null,
    confirmedAt: null,
```

ยังไม่ได้ส่งงาน และยังไม่มีผู้ยืนยัน

**บรรทัด 459**

```ts
  }
```

ปิดข้อมูล

**บรรทัด 460–462**

```ts
  db.records.push(r)
  save()
  return r.id
```

เพิ่มเข้ารายการ บันทึก และส่งรหัสกลับ

**บรรทัด 463**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 465**

```ts
export async function updateRecordSection(id: string, section: RecordSection, data: unknown): Promise<void> {
```

updateRecordSection รับรหัส ชื่อส่วน และข้อมูลใหม่

**บรรทัด 466**

```ts
  await delay()
```

รอเล็กน้อย

**บรรทัด 467–468**

```ts
  const r = findRecord(id)
  if (!r) throw new Error('ไม่พบรายการ')
```

หา Request ไม่เจอ → แจ้ง

**บรรทัด 469**

```ts
  if (section === 'request') {
```

ส่วน request...

**บรรทัด 470**

```ts
    const patch = data as Partial<MaintenanceRecord>
```

ข้อมูลที่แก้

**บรรทัด 471**

```ts
    if (patch.status && patch.status !== r.status) applyStatus(r, patch.status)
```

ถ้าเปลี่ยนสถานะ ให้ผ่านกฎการยืนยัน (applyStatus — ช่างตั้ง เสร็จสิ้น เองไม่ได้)

**บรรทัด 472**

```ts
    Object.assign(r, patch, { id: r.id, status: r.status })
```

เขียนข้อมูลใหม่ทับ (ห้ามเปลี่ยนรหัส และใช้สถานะที่ผ่านกฎแล้ว)

**บรรทัด 473**

```ts
  }
```

ปิดส่วน request

**บรรทัด 474**

```ts
  else if (section === 'inspection') r.inspection = clone(data as MockRecord['inspection'])
```

ส่วน inspection → แทนค่าแบบฟอร์มทั้งหมด

**บรรทัด 475**

```ts
  else if (section === 'service') r.servicePerson = clone(data as SignatureBlock)
```

ส่วน service → แทนผู้ลงนามฝั่งช่าง

**บรรทัด 476**

```ts
  else r.customer = clone(data as SignatureBlock)
```

นอกนั้น (customer) → แทนผู้ลงนามฝั่งลูกค้า

**บรรทัด 477**

```ts
  save()
```

บันทึก

**บรรทัด 478**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 480–484**

```ts
export async function duplicateRecord(id: string, date: string): Promise<string | null> {
  const r = findRecord(id)
  if (!r) return null
  return createRecord({ deviceId: r.deviceId, date, service: r.service, description: r.description, location: r.location, autoConfirmHours: r.autoConfirmHours })
}
```

duplicateRecord: หา Request ต้นฉบับ แล้วสร้างใหม่ในวันที่เลือก โดยคัดลอกบริการ รายละเอียด ตำแหน่ง และเวลายืนยันอัตโนมัติ

**บรรทัด 486**

```ts
/** เปลี่ยนสถานะตามกฎการยืนยัน: ช่างตั้ง เสร็จสิ้น เองไม่ได้ ต้องส่งเป็น รอการยืนยัน ก่อน */
```

คอมเมนต์: กฎการเปลี่ยนสถานะ

**บรรทัด 487**

```ts
function applyStatus(r: MockRecord, to: MaintenanceRecord['status']) {
```

ฟังก์ชัน applyStatus รับ Request และสถานะใหม่

**บรรทัด 488**

```ts
  if (to === 'เสร็จสิ้น') {
```

ถ้าจะเป็น เสร็จสิ้น...

**บรรทัด 489**

```ts
    if (!isAdmin()) throw new Error('เฉพาะ Admin ยืนยันงานเป็น เสร็จสิ้น ได้ — ให้ส่งงานเป็น รอการยืนยัน')
```

ผู้ใช้ไม่ใช่ Admin → แจ้งข้อผิดพลาด (ให้ส่งเป็น รอการยืนยัน แทน)

**บรรทัด 490–491**

```ts
    r.confirmedBy = currentAccount()?.username ?? null
    r.confirmedAt = Date.now()
```

บันทึกผู้ยืนยันและเวลา

**บรรทัด 492–495**

```ts
  } else {
    r.confirmedBy = null
    r.confirmedAt = null
  }
```

สถานะอื่น → ล้างผู้ยืนยันและเวลา

**บรรทัด 496**

```ts
  r.submittedAt = to === 'รอการยืนยัน' ? Date.now() : null
```

ถ้าเป็น รอการยืนยัน บันทึกเวลาส่งงาน (เริ่มนับยืนยันอัตโนมัติ) ไม่งั้นล้าง

**บรรทัด 497**

```ts
  r.status = to
```

ตั้งสถานะใหม่

**บรรทัด 498**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 500–506**

```ts
async function changeStatus(id: string, to: MaintenanceRecord['status']) {
  await delay()
  const r = findRecord(id)
  if (!r) throw new Error('ไม่พบรายการ')
  applyStatus(r, to)
  save()
}
```

changeStatus: หา Request → เปลี่ยนสถานะผ่านกฎ → บันทึก (ไม่เจอแจ้ง "ไม่พบรายการ")

**บรรทัด 508–510**

```ts
export async function markCompleted(id: string): Promise<void> {
  await changeStatus(id, 'เสร็จสิ้น')
}
```

markCompleted: เปลี่ยนเป็น เสร็จสิ้น (ผ่านกฎ — เฉพาะ Admin)

**บรรทัด 512–514**

```ts
export async function submitForConfirmation(id: string): Promise<void> {
  await changeStatus(id, 'รอการยืนยัน')
}
```

submitForConfirmation: ช่างส่งงาน เปลี่ยนเป็น รอการยืนยัน

**บรรทัด 516–519**

```ts
export async function confirmRecord(id: string): Promise<void> {
  if (findRecord(id)?.status !== 'รอการยืนยัน') throw new Error('รายการนี้ไม่ได้อยู่ในสถานะ รอการยืนยัน')
  await changeStatus(id, 'เสร็จสิ้น')
}
```

confirmRecord: ต้องอยู่ใน รอการยืนยัน ก่อน แล้วเปลี่ยนเป็น เสร็จสิ้น (ผ่านกฎ — เฉพาะ Admin)

**บรรทัด 521–524**

```ts
export async function rejectRecord(id: string, _note?: string): Promise<void> {
  if (!isAdmin()) throw new Error('เฉพาะ Admin ส่งงานกลับได้')
  await changeStatus(id, 'กำลังดำเนินการ')
}
```

rejectRecord: เฉพาะ Admin ส่งกลับได้ เปลี่ยนเป็น กำลังดำเนินการ (หมายเหตุยังไม่ได้เก็บ)

**บรรทัด 526–530**

```ts
export async function exportRecord(id: string, _format: string): Promise<Blob | null> {
  const r = findRecord(id)
  if (!r) return null
  return new Blob([JSON.stringify({ ...r, device: device(r.deviceId) }, null, 2)], { type: 'application/json' })
}
```

exportRecord: แปลง Request + อุปกรณ์เป็นไฟล์ JSON (ยังไม่สนรูปแบบที่ขอ)

**บรรทัด 532–539**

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

**บรรทัด 541–543**

```ts
/* =====================================================================
   inspections.api — My Request
   ===================================================================== */
```

คอมเมนต์หัวกลุ่ม My Request

**บรรทัด 544–548**

```ts
export async function listMyRequests(): Promise<RecordSummary[]> {
  await delay()
  const u = currentAccount()
  return u ? findRecords({ createdBy: u.username }).map(toSummary) : []
}
```

listMyRequests: Request ที่ผู้ใช้ปัจจุบันสร้าง (แบบย่อ) ถ้าไม่มีใครล็อกอินคืนรายการว่าง

**บรรทัด 550–552**

```ts
export async function createMyRequest(data: RecordInput): Promise<string | null> {
  return createRecord(data)
}
```

createMyRequest: ใช้ createRecord เหมือนกัน

**บรรทัด 554–556**

```ts
/* =====================================================================
   profile.api
   ===================================================================== */
```

คอมเมนต์หัวกลุ่ม profile.api

**บรรทัด 557–559**

```ts
export async function getProfile(): Promise<User | null> {
  return me()
}
```

getProfile: เหมือน me

**บรรทัด 561–567**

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

**บรรทัด 569–574**

```ts
export async function uploadAvatar(file: Blob): Promise<void> {
  const u = currentAccount()
  if (!u) throw new Error('ยังไม่ได้เข้าสู่ระบบ')
  u.avatar = await blobToDataUrl(file)
  save()
}
```

uploadAvatar: ต้องล็อกอินอยู่ แปลงรูปเป็นข้อความเก็บในบัญชี บันทึก

**บรรทัด 576**

```ts
export async function changePassword(oldPassword: string, newPassword: string): Promise<void> {
```

changePassword รับรหัสเดิมและรหัสใหม่

**บรรทัด 577**

```ts
  await delay()
```

รอเล็กน้อย

**บรรทัด 578–579**

```ts
  const u = currentAccount()
  if (!u) throw new Error('ยังไม่ได้เข้าสู่ระบบ')
```

ต้องล็อกอินอยู่

**บรรทัด 580**

```ts
  if (u.password !== oldPassword) throw new Error('รหัสผ่านปัจจุบันไม่ถูกต้อง')
```

รหัสเดิมไม่ตรง → แจ้ง "รหัสผ่านปัจจุบันไม่ถูกต้อง"

**บรรทัด 581**

```ts
  if (newPassword.length < 6) throw new Error('รหัสผ่านต้องยาวอย่างน้อย 6 ตัวอักษร')
```

รหัสใหม่สั้นกว่า 6 ตัว → แจ้ง

**บรรทัด 582–583**

```ts
  u.password = newPassword
  save()
```

ตั้งรหัสใหม่ และบันทึก

**บรรทัด 584**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 586–588**

```ts
/* =====================================================================
   notifications.api
   ===================================================================== */
```

คอมเมนต์หัวกลุ่ม notifications.api

**บรรทัด 589–592**

```ts
export async function listNotifications(): Promise<NotificationItem[]> {
  await delay()
  return notifications()
}
```

listNotifications: รายการแจ้งเตือนทั้งหมด (ใกล้ถึงกำหนด + เลยกำหนด)

**บรรทัด 594–596**

```ts
/* =====================================================================
   inspections.api — ปฏิทิน
   ===================================================================== */
```

คอมเมนต์หัวกลุ่มปฏิทิน

**บรรทัด 597–603**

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

**บรรทัด 605–610**

```ts
export async function getCalendarDay(date: string, deviceId?: string): Promise<RecordSummary[]> {
  await delay()
  return findRecords({ deviceId })
    .filter((r) => r.date === date)
    .map(toSummary)
}
```

getCalendarDay: Request ของวันนั้นพอดี แบบย่อ

**บรรทัด 612–614**

```ts
/* =====================================================================
   attachments.api
   ===================================================================== */
```

คอมเมนต์หัวกลุ่ม attachments.api

**บรรทัด 615**

```ts
const listOf = (r: MockRecord, kind: AttachmentKind) => (kind === 'image' ? r.images : r.files)
```

listOf: เลือกรายการรูปหรือรายการเอกสารของ Request ตามชนิด

**บรรทัด 617–622**

```ts
export async function listAttachments(recordId: string, kind?: AttachmentKind): Promise<Attachment[]> {
  const r = findRecord(recordId)
  if (!r) return []
  const list = kind ? listOf(r, kind) : [...r.images, ...r.files]
  return Promise.all(list.map(toAttachment))
}
```

listAttachments: ไฟล์แนบของ Request (เฉพาะชนิด หรือทั้งหมด) แปลงให้มีที่อยู่

**บรรทัด 624**

```ts
export async function uploadAttachment(recordId: string, kind: AttachmentKind, file: File): Promise<void> {
```

uploadAttachment รับรหัส Request ชนิด และไฟล์

**บรรทัด 625–626**

```ts
  const r = findRecord(recordId)
  if (!r) throw new Error('ไม่พบรายการ')
```

หา Request ไม่เจอ → แจ้ง

**บรรทัด 627–629**

```ts
  let blob: Blob = file
  let name = file.name
  let mime = file.type
```

เริ่มจากไฟล์ ชื่อ และชนิดเดิม

**บรรทัด 630–638**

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

**บรรทัด 639**

```ts
  const id = 'U' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
```

ออกรหัสไฟล์ใหม่แบบสุ่ม (ขึ้นต้นด้วย U)

**บรรทัด 640**

```ts
  await blobs.put(id, blob)
```

เก็บไฟล์ลง IndexedDB

**บรรทัด 641**

```ts
  listOf(r, kind).push({ id, name, mime: mime || blob.type || 'application/octet-stream', size: blob.size, src: 'blob' })
```

เพิ่มข้อมูลไฟล์ (รหัส ชื่อ ชนิด ขนาด แหล่ง = blob) เข้ารายการของ Request

**บรรทัด 642–643**

```ts
  save()
}
```

บันทึก และปิดฟังก์ชัน

**บรรทัด 645–649**

```ts
export async function downloadAttachment(recordId: string, attachmentId: string): Promise<Blob | null> {
  const r = findRecord(recordId)
  const a = r && [...r.images, ...r.files].find((x) => x.id === attachmentId)
  return a ? attachmentBlob(a) : null
}
```

downloadAttachment: หาไฟล์แนบใน Request แล้วส่งเนื้อไฟล์กลับ

**บรรทัด 651–654**

```ts
export async function downloadAllZip(_recordId: string, _kind: AttachmentKind): Promise<Blob | null> {
  // หน้าเว็บรวม zip เองจาก downloadAttachment
  return null
}
```

downloadAllZip: คืน null — หน้าเว็บรวม zip เองจากการดาวน์โหลดทีละไฟล์

**บรรทัด 656**

```ts
export async function deleteAttachment(recordId: string, attachmentId: string): Promise<void> {
```

deleteAttachment รับรหัส Request และรหัสไฟล์

**บรรทัด 657**

```ts
  await delay()
```

รอเล็กน้อย

**บรรทัด 658–659**

```ts
  const r = findRecord(recordId)
  if (!r) return
```

หา Request ไม่เจอก็จบ

**บรรทัด 660**

```ts
  for (const list of [r.images, r.files]) {
```

ดูทั้งรายการรูปและรายการเอกสาร

**บรรทัด 661**

```ts
    const i = list.findIndex((a) => a.id === attachmentId)
```

หาตำแหน่งของไฟล์

**บรรทัด 662**

```ts
    if (i >= 0) {
```

ถ้าเจอ...

**บรรทัด 663–668**

```ts
      if (list[i].src === 'blob') {
        await blobs.del(attachmentId)
        const url = objectUrls.get(attachmentId)
        if (url) URL.revokeObjectURL(url)
        objectUrls.delete(attachmentId)
      }
```

ถ้าเป็นไฟล์อัปโหลด ลบจาก IndexedDB และคืนหน่วยความจำของที่อยู่ชั่วคราว

**บรรทัด 669**

```ts
      list.splice(i, 1)
```

เอาออกจากรายการ

**บรรทัด 670–673**

```ts
    }
  }
  save()
}
```

ปิดเงื่อนไข ปิดการวน บันทึก และปิดฟังก์ชัน
