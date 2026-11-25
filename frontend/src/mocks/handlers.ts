/* =====================================================================
   API จำลอง — ทำงานในเบราว์เซอร์ทั้งหมด (เปิดด้วย VITE_USE_MOCK=true)
   - ข้อมูลเก็บใน localStorage ('bms.mock.db.v2') แก้ไขแล้วยังอยู่หลังรีเฟรช
   - ไฟล์ที่อัปโหลดเก็บใน IndexedDB ('bms-mock-blobs')
   - ล้างข้อมูลกลับเป็นชุดเริ่มต้น: เรียก resetMockData() หรือลบ key ใน localStorage
   ฟังก์ชันในไฟล์นี้มีชื่อ/รูปแบบตรงกับ src/api/*.api.ts
   ===================================================================== */
import { CATEGORIES } from '../constants/categories'
import { env } from '../config/env'
import { isAdminRole } from '../constants/manage'
import type { User, Role } from '../types/user'
import type { Attachment, AttachmentKind } from '../types/attachment'
import type { Device, DeviceCategory, FormType, InspectionField } from '../types/device'
import type { BellNotification, NotificationItem, NotificationList } from '../types/notification'
import { DEFAULT_PERMISSIONS } from '../types/permission'
import type { MaintenanceRecord, RecordSection, RecordSummary, SignatureBlock } from '../types/record'
import { pad2, parseYmd, todayStr } from '../utils/date'
import { blobToDataUrl, downscaleImage } from '../utils/file'
import type { UserInput } from '../api/users.api'
import type { RecordInput } from '../api/inspections.api'
import { DEFAULT_CLIENT_CONFIG } from '../api/client-config.api'
import { buildSeed, DEVICES, FORMS, serviceOptions, type MockAccount, type MockAttachment, type MockDb, type MockRecord } from './seed'

/** รหัสผ่านขั้นต่ำ (ค่าเดียวกับ PASSWORD_MIN_LENGTH เริ่มต้นของ backend) */
const MIN_PW = DEFAULT_CLIENT_CONFIG.passwordMinLength

const DB_KEY = 'bms.mock.db.v3' // v3: บทบาทเป็น SUPER_ADMIN / ADMIN / TECHNICIAN / VIEWER
const OLD_DB_KEY = 'bms.mock.db.v2' // v2: ค่าสถานะเป็นภาษาไทย, บทบาทแบบเดิม admin(level) / tech / user
const SESSION_KEY = 'bms.mock.session'

/** หน่วงเวลาเล็กน้อยให้เห็นสถานะ "กำลังโหลด" เหมือนเรียก server จริง */
const delay = (ms = 120) => new Promise((r) => setTimeout(r, ms))
const clone = <T,>(v: T): T => structuredClone(v)

/* ---------- localStorage (กันกรณีถูกบล็อก) ---------- */
const memLs: Record<string, string> = {}
const ls = {
  get: (k: string) => {
    try {
      return localStorage.getItem(k)
    } catch {
      return memLs[k] ?? null
    }
  },
  set: (k: string, v: string) => {
    try {
      localStorage.setItem(k, v)
    } catch {
      memLs[k] = v
    }
  },
  del: (k: string) => {
    try {
      localStorage.removeItem(k)
    } catch {
      delete memLs[k]
    }
  },
}

let db: MockDb = load()

function load(): MockDb {
  try {
    const raw = ls.get(DB_KEY)
    if (raw) {
      const d = JSON.parse(raw) as MockDb
      if (Array.isArray(d.accounts) && Array.isArray(d.records)) return d
    }
    // ย้ายข้อมูลจาก v2 (เก็บรายการที่ผู้ใช้แก้ไว้) โดยแปลงบทบาทเดิมเป็นบทบาทใหม่
    const old = ls.get(OLD_DB_KEY)
    if (old) {
      const d = JSON.parse(old) as MockDb
      if (Array.isArray(d.accounts) && Array.isArray(d.records)) {
        d.accounts = d.accounts.map((a) => ({ ...a, role: migrateRole(a as unknown as { role: string; level?: number }) }))
        for (const a of d.accounts) delete (a as { level?: number }).level
        ls.set(DB_KEY, JSON.stringify(d))
        ls.del(OLD_DB_KEY)
        return d
      }
    }
  } catch {
    /* ข้อมูลเสีย -> สร้างใหม่ */
  }
  const d = buildSeed()
  ls.set(DB_KEY, JSON.stringify(d))
  return d
}
const save = () => ls.set(DB_KEY, JSON.stringify(db))

/** แปลงบทบาทแบบเดิม (mockup) เป็นบทบาทใหม่ — admin L1 → SUPER_ADMIN, admin L2 → ADMIN, tech → TECHNICIAN, user → VIEWER */
function migrateRole(a: { role: string; level?: number }): Role {
  if (a.role === 'admin') return a.level === 1 ? 'SUPER_ADMIN' : 'ADMIN'
  if (a.role === 'tech') return 'TECHNICIAN'
  if (a.role === 'user') return 'VIEWER'
  return a.role as Role
}

/** ล้างข้อมูลจำลองกลับเป็นชุดเริ่มต้น */
export async function resetMockData() {
  await blobs.clear()
  ls.del(DB_KEY)
  ls.del(SESSION_KEY)
  db = load()
}

/* ---------- ไฟล์ที่อัปโหลด (IndexedDB) ---------- */
const blobs = (() => {
  const mem = new Map<string, Blob>()
  let dbp: Promise<IDBDatabase> | null = null
  const open = () =>
    (dbp ??= new Promise((res, rej) => {
      const rq = indexedDB.open('bms-mock-blobs', 1)
      rq.onupgradeneeded = () => rq.result.createObjectStore('b')
      rq.onsuccess = () => res(rq.result)
      rq.onerror = () => rej(rq.error)
    }))
  const tx = async <T,>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T> | void) => {
    const idb = await open()
    return new Promise<T | undefined>((res, rej) => {
      const t = idb.transaction('b', mode)
      const rq = fn(t.objectStore('b'))
      t.oncomplete = () => res(rq ? rq.result : undefined)
      t.onerror = () => rej(t.error)
    })
  }
  return {
    async put(id: string, b: Blob) {
      mem.set(id, b)
      await tx('readwrite', (s) => s.put(b, id)).catch(() => {})
    },
    async get(id: string) {
      if (mem.has(id)) return mem.get(id)!
      const b = await tx<Blob>('readonly', (s) => s.get(id)).catch(() => undefined)
      if (b) mem.set(id, b)
      return b ?? null
    },
    async del(id: string) {
      mem.delete(id)
      await tx('readwrite', (s) => s.delete(id)).catch(() => {})
    },
    async clear() {
      mem.clear()
      await tx('readwrite', (s) => s.clear()).catch(() => {})
    },
  }
})()

/* ---------- ไฟล์ตัวอย่าง: ชื่อไฟล์ใน mocks/assets -> URL ---------- */
const assetFiles = import.meta.glob('./assets/*', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
const SEED_URL: Record<string, string> = {}
for (const [path, url] of Object.entries(assetFiles)) SEED_URL[path.replace(/^.*\/|\.[^.]+$/g, '')] = url

const objectUrls = new Map<string, string>()

/** แปลงไฟล์แนบในฐานข้อมูลจำลอง -> Attachment ที่หน้าเว็บใช้ (มี url) */
async function toAttachment(a: MockAttachment): Promise<Attachment> {
  let url: string | undefined
  if (a.src === 'seed') url = SEED_URL[a.key ?? '']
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
  return { id: a.id, name: a.name, mime: a.mime, size: a.size, url }
}

async function attachmentBlob(a: MockAttachment): Promise<Blob | null> {
  if (a.src === 'blob') return blobs.get(a.id)
  const url = SEED_URL[a.key ?? '']
  if (!url) return null
  const res = await fetch(url)
  return res.ok ? new Blob([await res.arrayBuffer()], { type: a.mime }) : null
}

/* ---------- ตัวช่วย ---------- */
const publicAccount = ({ password: _pw, ...a }: MockAccount): User => ({ ...clone(a), permissions: DEFAULT_PERMISSIONS[a.role] })
const findAccount = (id: string) => db.accounts.find((a) => a.id === id)
const byUsername = (u: string) => db.accounts.find((a) => a.username.toLowerCase() === u.trim().toLowerCase())
const USERNAME_RE = /^[A-Za-z0-9_.-]{3,}$/

function currentAccount(): MockAccount | null {
  const u = ls.get(SESSION_KEY)
  const a = u ? db.accounts.find((x) => x.username === u && x.active) : undefined
  if (a) return a
  // ไม่บังคับล็อกอิน: ใช้ Super Admin (admin1) เป็นผู้ใช้ปัจจุบัน
  return env.authEnabled ? null : (db.accounts.find((x) => x.role === 'SUPER_ADMIN' && x.active) ?? null)
}

function device(id: string): Device | null {
  const d = DEVICES.find((x) => x.id === id)
  return d ? { ...d, ...db.devices[id] } : null
}

const sortRecs = (arr: MockRecord[]) => arr.sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id))

/** ผู้ใช้ปัจจุบันเป็น Admin / Super Admin ไหม */
const isAdmin = () => isAdminRole(currentAccount()?.role)

/** ตรวจงานที่ รอการยืนยัน และตั้งยืนยันอัตโนมัติไว้ — ถ้าครบเวลาแล้ว เปลี่ยนเป็น เสร็จสิ้น
 *  (ระบบจริงจะให้ Worker ทำตามเวลา — ข้อมูลจำลองเลยตรวจทุกครั้งที่อ่านรายการแทน) */
function sweepAutoConfirm() {
  const now = Date.now()
  let changed = false
  for (const r of db.records) {
    if (r.status !== 'รอการยืนยัน' || !r.autoConfirmHours || !r.submittedAt) continue
    const due = r.submittedAt + r.autoConfirmHours * 3600e3
    if (due <= now) {
      r.status = 'เสร็จสิ้น'
      r.confirmedBy = 'auto'
      r.confirmedAt = due
      changed = true
    }
  }
  if (changed) save()
}

function findRecords(f: { deviceId?: string; cat?: string; createdBy?: string } = {}) {
  sweepAutoConfirm()
  return sortRecs(
    db.records.filter(
      (r) =>
        (!f.deviceId || r.deviceId === f.deviceId) &&
        (!f.cat || DEVICES.find((d) => d.id === r.deviceId)?.cat === f.cat) &&
        (!f.createdBy || r.createdBy === f.createdBy),
    ),
  )
}
const findRecord = (id: string) => {
  sweepAutoConfirm()
  return db.records.find((r) => r.id === id)
}

async function toRecord(r: MockRecord): Promise<MaintenanceRecord> {
  return { ...clone(r), images: await Promise.all(r.images.map(toAttachment)), files: await Promise.all(r.files.map(toAttachment)) }
}

function toSummary(r: MockRecord): RecordSummary {
  return { id: r.id, date: r.date, status: r.status, service: r.service, location: r.location, device: device(r.deviceId)! }
}

/** ระงับ/ลดบทบาท/ลบ Super Admin คนสุดท้ายไม่ได้ */
function assertKeepsSuperAdmin(id: string, next: Partial<MockAccount> | null) {
  const a = findAccount(id)!
  const wasSuper = a.role === 'SUPER_ADMIN' && a.active
  const n = next ? { ...a, ...next } : null
  const willSuper = !!n && n.role === 'SUPER_ADMIN' && n.active
  const others = db.accounts.filter((x) => x.role === 'SUPER_ADMIN' && x.active && x.id !== id).length
  if (wasSuper && !willSuper && others === 0) throw new Error('ต้องมี Super Admin (ใช้งานอยู่) อย่างน้อย 1 บัญชี')
}

/* =====================================================================
   auth.api
   ===================================================================== */
export async function login(username: string, password: string): Promise<User | null> {
  await delay()
  const a = byUsername(username)
  if (!a || a.password !== password) return null
  if (!a.active) throw new Error('บัญชีนี้ถูกระงับการใช้งาน กรุณาติดต่อ Admin')
  ls.set(SESSION_KEY, a.username)
  return publicAccount(a)
}

export async function logout(): Promise<void> {
  ls.del(SESSION_KEY)
}

export async function me(): Promise<User | null> {
  await delay(40)
  const a = currentAccount()
  return a ? publicAccount(a) : null
}

/* =====================================================================
   users.api (เดิม accounts)
   ===================================================================== */
export async function listUsers(roles?: Role[]): Promise<User[]> {
  await delay()
  return db.accounts.filter((a) => !roles || roles.includes(a.role)).map(publicAccount)
}

export async function getUser(id: string): Promise<User | null> {
  await delay()
  const a = findAccount(id)
  return a ? publicAccount(a) : null
}

export async function createUser(data: UserInput): Promise<string | null> {
  await delay()
  if (!USERNAME_RE.test(data.username ?? '')) throw new Error('Username ต้องยาวอย่างน้อย 3 ตัวอักษร (a-z, 0-9, _ . -)')
  if (byUsername(data.username)) throw new Error('Username นี้ถูกใช้แล้ว')
  if (!data.password || data.password.length < MIN_PW) throw new Error(`รหัสผ่านต้องยาวอย่างน้อย ${MIN_PW} ตัวอักษร`)
  const a: MockAccount = {
    id: 'A' + String(db.seq.acc++).padStart(3, '0'),
    username: data.username.trim(),
    password: data.password,
    role: data.role,
    firstName: data.firstName ?? '',
    lastName: data.lastName ?? '',
    empId: data.empId ?? '',
    jobTitle: data.jobTitle ?? '',
    company: data.company ?? '',
    avatar: '',
    active: true,
  }
  db.accounts.push(a)
  save()
  return a.id
}

export async function updateUser(id: string, data: Partial<User>): Promise<void> {
  await delay()
  const a = findAccount(id)
  if (!a) throw new Error('ไม่พบบัญชี')
  if (data.username && data.username.toLowerCase() !== a.username.toLowerCase()) {
    if (!USERNAME_RE.test(data.username)) throw new Error('Username ไม่ถูกต้อง')
    if (byUsername(data.username)) throw new Error('Username นี้ถูกใช้แล้ว')
    if (ls.get(SESSION_KEY) === a.username) ls.set(SESSION_KEY, data.username)
  }
  assertKeepsSuperAdmin(id, data)
  Object.assign(a, data, { id: a.id })
  save()
}

export async function suspendUser(id: string): Promise<void> {
  await updateUser(id, { active: false })
}

export async function activateUser(id: string): Promise<void> {
  await updateUser(id, { active: true })
}

export async function resetPassword(id: string, newPassword: string): Promise<void> {
  await delay()
  if (!newPassword || newPassword.length < MIN_PW) throw new Error(`รหัสผ่านต้องยาวอย่างน้อย ${MIN_PW} ตัวอักษร`)
  const a = findAccount(id)
  if (!a) throw new Error('ไม่พบบัญชี')
  a.password = newPassword
  save()
}

export async function deleteUser(id: string): Promise<void> {
  await delay()
  if (!findAccount(id)) throw new Error('ไม่พบบัญชี')
  assertKeepsSuperAdmin(id, null)
  db.accounts = db.accounts.filter((x) => x.id !== id)
  save()
}

/* =====================================================================
   equipment.api (เดิม devices)
   ===================================================================== */
export async function listCategories(): Promise<{ key: DeviceCategory; label: string }[]> {
  return clone(CATEGORIES)
}

export async function listEquipment(cat?: DeviceCategory): Promise<Device[]> {
  await delay()
  return DEVICES.filter((d) => !cat || d.cat === cat).map((d) => device(d.id)!)
}

export async function getEquipment(id: string): Promise<Device | null> {
  await delay()
  return device(id)
}

export async function updateEquipment(id: string, data: Partial<Pick<Device, 'model' | 'sn' | 'location'>>): Promise<void> {
  await delay()
  db.devices[id] = { ...db.devices[id], ...data }
  save()
}

export async function getServiceOptions(deviceId: string): Promise<string[]> {
  return serviceOptions(deviceId)
}

export async function getInspectionForm(formType: FormType): Promise<InspectionField[]> {
  await delay(40)
  return clone(FORMS[formType] ?? [])
}

/* =====================================================================
   inspections.api — Request (เดิม records)
   ===================================================================== */
export async function listRecords(filter?: { deviceId?: string; cat?: string }): Promise<MaintenanceRecord[]> {
  await delay()
  return Promise.all(findRecords(filter).map(toRecord))
}

export async function getRecord(id: string): Promise<MaintenanceRecord | null> {
  await delay()
  const r = findRecord(id)
  return r ? toRecord(r) : null
}

/** รายการที่ใกล้วันนี้ที่สุด (เท่ากันเลือกอันที่ผ่านมาแล้ว) */
export async function getNearestRecord(deviceId: string): Promise<MaintenanceRecord | null> {
  await delay()
  const list = findRecords({ deviceId })
  if (!list.length) return null
  const t = parseYmd(todayStr()).getTime()
  const best = list.reduce((b, r) => {
    const dr = Math.abs(parseYmd(r.date).getTime() - t)
    const db_ = Math.abs(parseYmd(b.date).getTime() - t)
    return dr < db_ || (dr === db_ && r.date < b.date) ? r : b
  })
  return toRecord(best)
}

/** แจ้งเตือน: งานที่ยังไม่เสร็จภายใน 30 วันข้างหน้า + งานที่เลยกำหนดแล้วยังไม่เสร็จ
 *  + งานที่ รอการยืนยัน (แสดงเฉพาะบัญชี Admin / Super Admin และขึ้นก่อนรายการอื่น) */
function notifications(): NotificationItem[] {
  const t = parseYmd(todayStr()).getTime()
  const admin = isAdmin()
  const review: NotificationItem[] = []
  const out: NotificationItem[] = []
  for (const r of findRecords()) {
    const diff = Math.round((parseYmd(r.date).getTime() - t) / 86400000)
    const item = { recordId: r.id, date: r.date, diff, status: r.status, service: r.service, device: device(r.deviceId)! }
    if (r.status === 'รอการยืนยัน') {
      if (admin) review.push(item)
      continue
    }
    const open = r.status === 'รอดำเนินการ' || r.status === 'กำลังดำเนินการ'
    if ((diff >= 0 && diff <= 30 && open) || (diff < 0 && open)) out.push(item)
  }
  return [...review, ...out]
}

export async function getUpcoming(): Promise<NotificationItem[]> {
  await delay()
  return notifications().filter((n) => n.diff >= 0)
}

export async function createRecord(data: RecordInput): Promise<string | null> {
  await delay()
  const dev = device(data.deviceId)
  if (!dev) throw new Error('ไม่พบอุปกรณ์')
  const empty = (): SignatureBlock => ({ company: '', name: '', signature: '', date: '' })
  const r: MockRecord = {
    id: 'R' + String(db.seq.rec++).padStart(4, '0'),
    deviceId: data.deviceId,
    date: data.date,
    status: 'รอดำเนินการ',
    service: data.service ?? '',
    description: data.description ?? '',
    location: data.location || dev.location,
    servicePerson: empty(),
    customer: empty(),
    inspection: {},
    images: [],
    files: [],
    createdBy: currentAccount()?.username ?? '',
    createdAt: Date.now(),
    autoConfirmHours: data.autoConfirmHours || null,
    submittedAt: null,
    confirmedBy: null,
    confirmedAt: null,
  }
  db.records.push(r)
  save()
  return r.id
}

export async function updateRecordSection(id: string, section: RecordSection, data: unknown): Promise<void> {
  await delay()
  const r = findRecord(id)
  if (!r) throw new Error('ไม่พบรายการ')
  if (section === 'request') {
    const patch = data as Partial<MaintenanceRecord>
    if (patch.status && patch.status !== r.status) applyStatus(r, patch.status)
    Object.assign(r, patch, { id: r.id, status: r.status })
  }
  else if (section === 'inspection') r.inspection = clone(data as MockRecord['inspection'])
  else if (section === 'service') r.servicePerson = clone(data as SignatureBlock)
  else r.customer = clone(data as SignatureBlock)
  save()
}

export async function duplicateRecord(id: string, date: string): Promise<string | null> {
  const r = findRecord(id)
  if (!r) return null
  return createRecord({ deviceId: r.deviceId, date, service: r.service, description: r.description, location: r.location, autoConfirmHours: r.autoConfirmHours })
}

/** เปลี่ยนสถานะตามกฎการยืนยัน: ช่างตั้ง เสร็จสิ้น เองไม่ได้ ต้องส่งเป็น รอการยืนยัน ก่อน */
function applyStatus(r: MockRecord, to: MaintenanceRecord['status']) {
  if (to === 'เสร็จสิ้น') {
    if (!isAdmin()) throw new Error('เฉพาะ Admin ยืนยันงานเป็น เสร็จสิ้น ได้ — ให้ส่งงานเป็น รอการยืนยัน')
    r.confirmedBy = currentAccount()?.username ?? null
    r.confirmedAt = Date.now()
  } else {
    r.confirmedBy = null
    r.confirmedAt = null
  }
  r.submittedAt = to === 'รอการยืนยัน' ? Date.now() : null
  r.status = to
}

async function changeStatus(id: string, to: MaintenanceRecord['status']) {
  await delay()
  const r = findRecord(id)
  if (!r) throw new Error('ไม่พบรายการ')
  applyStatus(r, to)
  save()
}

export async function markCompleted(id: string): Promise<void> {
  await changeStatus(id, 'เสร็จสิ้น')
}

export async function submitForConfirmation(id: string): Promise<void> {
  await changeStatus(id, 'รอการยืนยัน')
}

export async function confirmRecord(id: string): Promise<void> {
  if (findRecord(id)?.status !== 'รอการยืนยัน') throw new Error('รายการนี้ไม่ได้อยู่ในสถานะ รอการยืนยัน')
  await changeStatus(id, 'เสร็จสิ้น')
}

export async function rejectRecord(id: string, _note?: string): Promise<void> {
  if (!isAdmin()) throw new Error('เฉพาะ Admin ส่งงานกลับได้')
  await changeStatus(id, 'กำลังดำเนินการ')
}

export async function exportRecord(id: string, _format: string): Promise<Blob | null> {
  const r = findRecord(id)
  if (!r) return null
  return new Blob([JSON.stringify({ ...r, device: device(r.deviceId) }, null, 2)], { type: 'application/json' })
}

export async function deleteRecord(id: string): Promise<void> {
  await delay()
  const r = findRecord(id)
  if (!r) return
  for (const a of [...r.images, ...r.files]) if (a.src === 'blob') await blobs.del(a.id)
  db.records = db.records.filter((x) => x.id !== id)
  save()
}

/* =====================================================================
   inspections.api — My Request
   ===================================================================== */
export async function listMyRequests(): Promise<RecordSummary[]> {
  await delay()
  const u = currentAccount()
  return u ? findRecords({ createdBy: u.username }).map(toSummary) : []
}

export async function createMyRequest(data: RecordInput): Promise<string | null> {
  return createRecord(data)
}

/* =====================================================================
   profile.api
   ===================================================================== */
export async function getProfile(): Promise<User | null> {
  return me()
}

export async function updateProfile(data: Partial<Pick<User, 'firstName' | 'lastName' | 'empId' | 'jobTitle'>>): Promise<void> {
  await delay()
  const u = currentAccount()
  if (!u) throw new Error('ยังไม่ได้เข้าสู่ระบบ')
  Object.assign(u, data)
  save()
}

export async function uploadAvatar(file: Blob): Promise<void> {
  const u = currentAccount()
  if (!u) throw new Error('ยังไม่ได้เข้าสู่ระบบ')
  u.avatar = await blobToDataUrl(file)
  save()
}

export async function changePassword(oldPassword: string, newPassword: string): Promise<void> {
  await delay()
  const u = currentAccount()
  if (!u) throw new Error('ยังไม่ได้เข้าสู่ระบบ')
  if (u.password !== oldPassword) throw new Error('รหัสผ่านปัจจุบันไม่ถูกต้อง')
  if (newPassword.length < MIN_PW) throw new Error(`รหัสผ่านต้องยาวอย่างน้อย ${MIN_PW} ตัวอักษร`)
  u.password = newPassword
  save()
}

/* =====================================================================
   notifications.api
   ===================================================================== */
/** กระดิ่ง (ข้อมูลจำลอง): แปลงรายการแจ้งเตือนที่คำนวณได้เป็นรูปแบบเดียวกับ backend — สถานะอ่านแล้วเก็บแค่ในหน้าที่เปิดอยู่ */
const readIds = new Set<string>()
export async function listNotifications(): Promise<NotificationList> {
  await delay()
  const items = notifications().map((n): BellNotification => {
    const id = `${n.recordId}:${n.status}:${n.date}`
    const review = n.status === 'รอการยืนยัน'
    return {
      id,
      type: review ? 'PENDING_CONFIRMATION' : n.diff < 0 ? 'OVERDUE' : 'DUE_SOON',
      title: `${review ? 'รอการยืนยัน' : n.diff < 0 ? 'เลยกำหนดตรวจ' : n.diff === 0 ? 'ถึงกำหนดตรวจวันนี้' : `อีก ${n.diff} วันถึงกำหนดตรวจ`}: ${n.device.name}`,
      body: `${n.date.split('-').reverse().join('-')} · ${n.service || 'Request'}`,
      createdAt: Date.now(),
      readAt: readIds.has(id) ? Date.now() : null,
      request: { id: n.recordId, date: n.date, status: n.status, device: n.device },
      workOrder: null,
    }
  })
  return { unread: items.filter((i) => !i.readAt).length, items }
}

export async function markNotificationRead(id: string): Promise<void> {
  readIds.add(id)
}

export async function markAllNotificationsRead(): Promise<void> {
  for (const n of (await listNotifications()).items) readIds.add(n.id)
}

/* =====================================================================
   inspections.api — ปฏิทิน
   ===================================================================== */
export async function getCalendarMonth(year: number, month: number, deviceId?: string): Promise<RecordSummary[]> {
  await delay()
  const prefix = `${year}-${pad2(month)}-`
  return findRecords({ deviceId })
    .filter((r) => r.date.startsWith(prefix))
    .map(toSummary)
}

export async function getCalendarDay(date: string, deviceId?: string): Promise<RecordSummary[]> {
  await delay()
  return findRecords({ deviceId })
    .filter((r) => r.date === date)
    .map(toSummary)
}

/* =====================================================================
   attachments.api
   ===================================================================== */
const listOf = (r: MockRecord, kind: AttachmentKind) => (kind === 'image' ? r.images : r.files)

export async function listAttachments(recordId: string, kind?: AttachmentKind): Promise<Attachment[]> {
  const r = findRecord(recordId)
  if (!r) return []
  const list = kind ? listOf(r, kind) : [...r.images, ...r.files]
  return Promise.all(list.map(toAttachment))
}

export async function uploadAttachment(recordId: string, kind: AttachmentKind, file: File): Promise<void> {
  const r = findRecord(recordId)
  if (!r) throw new Error('ไม่พบรายการ')
  let blob: Blob = file
  let name = file.name
  let mime = file.type
  if (kind === 'image') {
    try {
      blob = await downscaleImage(file)
      name = name.replace(/\.[^.]+$/, '') + '.jpg'
      mime = 'image/jpeg'
    } catch {
      /* ย่อไม่ได้ -> ใช้ไฟล์เดิม */
    }
  }
  const id = 'U' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
  await blobs.put(id, blob)
  listOf(r, kind).push({ id, name, mime: mime || blob.type || 'application/octet-stream', size: blob.size, src: 'blob' })
  save()
}

export async function downloadAttachment(recordId: string, attachmentId: string): Promise<Blob | null> {
  const r = findRecord(recordId)
  const a = r && [...r.images, ...r.files].find((x) => x.id === attachmentId)
  return a ? attachmentBlob(a) : null
}

export async function downloadAllZip(_recordId: string, _kind: AttachmentKind): Promise<Blob | null> {
  // หน้าเว็บรวม zip เองจาก downloadAttachment
  return null
}

export async function deleteAttachment(recordId: string, attachmentId: string): Promise<void> {
  await delay()
  const r = findRecord(recordId)
  if (!r) return
  for (const list of [r.images, r.files]) {
    const i = list.findIndex((a) => a.id === attachmentId)
    if (i >= 0) {
      if (list[i].src === 'blob') {
        await blobs.del(attachmentId)
        const url = objectUrls.get(attachmentId)
        if (url) URL.revokeObjectURL(url)
        objectUrls.delete(attachmentId)
      }
      list.splice(i, 1)
    }
  }
  save()
}
