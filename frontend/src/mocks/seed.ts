/* =====================================================================
   ข้อมูลจำลองสำหรับทดสอบระบบ (ยกมาจาก mockup data.js) — ลบทั้งโฟลเดอร์ mocks ได้เมื่อต่อ backend จริง
   ===================================================================== */
import type { User } from '../types/user'
import type { Device, InspectionField, InspectionValue } from '../types/device'
import type { MaintenanceRecord } from '../types/record'
import { DEMO_ACCOUNTS } from '@bms/shared/demo'
import { DEVICES, FORMS, serviceOptions } from '@bms/shared'
import { ymd } from '../utils/date'

/** บัญชีในฐานข้อมูลจำลอง (เก็บรหัสผ่านไว้ตรวจตอนล็อกอิน) */
export type MockAccount = User & { password: string }

/** ไฟล์แนบในฐานข้อมูลจำลอง: seed = ไฟล์ตัวอย่างใน mocks/assets, blob = ไฟล์ที่อัปโหลด (IndexedDB) */
export type MockAttachment = { id: string; name: string; mime: string; size: number; src: 'seed' | 'blob'; key?: string }
export type MockRecord = Omit<MaintenanceRecord, 'images' | 'files'> & { images: MockAttachment[]; files: MockAttachment[] }

export interface MockDb {
  version: number
  accounts: MockAccount[]
  /** ค่าที่แก้ไขได้ของอุปกรณ์ (Model / S/N / Location) */
  devices: Record<string, Pick<Device, 'model' | 'sn' | 'location'>>
  records: MockRecord[]
  seq: { rec: number; acc: number }
}

/* ---------- อุปกรณ์ / แบบฟอร์มตรวจ / ตัวเลือก Service — ชุดเดียวกับ backend (@bms/shared) ---------- */
export { DEVICES, FORMS, serviceOptions } from '@bms/shared'

/* ---------- บัญชีตัวอย่าง (รหัสผ่าน: admin1234 / tech1234 / user1234) — ชุดเดียวกับ seed ของ backend ---------- */
const SEED_ACCOUNTS = DEMO_ACCOUNTS

/* ---------- ไฟล์ตัวอย่าง (mocks/assets) ---------- */
export const SEED_FILES: Record<string, { name: string; mime: string }> = {
  img_ups: { name: 'UPS front panel.jpg', mime: 'image/jpeg' },
  img_battery: { name: 'Battery bank.jpg', mime: 'image/jpeg' },
  img_chiller: { name: 'Chiller overview.jpg', mime: 'image/jpeg' },
  img_pump: { name: 'Pump and VSD.jpg', mime: 'image/jpeg' },
  img_trafo: { name: 'Transformer.jpg', mime: 'image/jpeg' },
  img_mdb: { name: 'MDB panel.jpg', mime: 'image/jpeg' },
  img_hv: { name: 'HV switchgear.jpg', mime: 'image/jpeg' },
  img_site: { name: 'Site overview.jpg', mime: 'image/jpeg' },
  doc_pdf: { name: 'Inspection report.pdf', mime: 'application/pdf' },
  doc_xlsx: { name: 'Measurement data.xlsx', mime: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' },
  doc_docx: { name: 'Service report.docx', mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' },
}

/** ลายเซ็นสมมติ (SVG) จากชื่อ — ชื่อเดียวกันได้ลายเซ็นเดิมทุกครั้ง */
function sigSvg(name: string) {
  let s = 7
  for (const ch of name) s = (s * 31 + ch.charCodeAt(0)) >>> 0
  const r = () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
  let x = 10
  let d = `M${x} ${45 + r() * 20}`
  for (let i = 0; i < 7; i++) {
    const nx = x + 20 + r() * 14
    d += ` C${x + 6} ${6 + r() * 76} ${nx - 6} ${6 + r() * 76} ${nx} ${28 + r() * 36}`
    x = nx
  }
  d += ` L${x + 26} ${52 + r() * 12}`
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='280' height='90' viewBox='0 0 280 90'><path d='${d}' fill='none' stroke='#14325c' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/></svg>`
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg)
}

function description(id: string) {
  if (id.startsWith('ups')) return 'ตรวจสอบสภาพทั่วไปของ UPS ทำความสะอาดพัดลมและช่องระบายอากาศ ตรวจวัดแรงดัน Input/Output และเปอร์เซ็นต์โหลด บันทึกค่าลงรายงาน'
  if (id.startsWith('battery')) return 'ตรวจวัดแรงดันและความต้านทานภายในของแบตเตอรี่แต่ละลูก ตรวจสอบขั้วและการขันแน่น ตรวจดูสภาพบวมหรือรั่วซึม'
  if (id === 'chiller-1' || id === 'chiller-2') return 'ตรวจเช็คแรงดันน้ำยา อุณหภูมิน้ำเข้า-ออก กระแสมอเตอร์ และเสียงผิดปกติ ทำความสะอาดสเตรนเนอร์'
  if (id === 'chiller-3' || id === 'chiller-4') return 'ตรวจสอบซีลปั๊ม แรงสั่นสะเทือน ตรวจพารามิเตอร์ VSD และกระแสมอเตอร์ขณะใช้งาน'
  if (id === 'chiller-5') return 'ตรวจสภาพฟิลเลอร์ ใบพัดลม สายพานและระบบเติมน้ำ ตรวจพารามิเตอร์ VSD'
  if (id.startsWith('chiller')) return 'ทำความสะอาดแผ่นกรองอากาศและคอยล์ ตรวจถาดน้ำทิ้งและวาล์วน้ำเย็น'
  if (id === 'elec-1') return 'ตรวจสอบตู้ MDB วัดความต้านทานสายดิน ตรวจจุดต่อสายและอุปกรณ์ตัดตอนป้องกันหลัก'
  if (id === 'elec-2') return 'ตรวจสอบระบบสายอากาศแรงสูง เสา อุปกรณ์หัวเสา ระยะห่างของสาย และระบบกราวด์'
  return 'ตรวจสอบสภาพภายนอกหม้อแปลง น้ำมัน สารดูดความชื้น บุชชิ่ง และวัดความต้านทานสายดิน'
}

function images(id: string) {
  if (id.startsWith('ups')) return ['img_ups', 'img_site', 'img_ups']
  if (id.startsWith('battery')) return ['img_battery', 'img_site', 'img_battery']
  if (id === 'chiller-3' || id === 'chiller-4') return ['img_pump', 'img_chiller', 'img_site']
  if (id.startsWith('chiller')) return ['img_chiller', 'img_site', 'img_pump']
  if (id === 'elec-1') return ['img_mdb', 'img_site', 'img_mdb']
  if (id === 'elec-2') return ['img_hv', 'img_site', 'img_hv']
  return ['img_trafo', 'img_site', 'img_hv']
}

/** ช่างประจำอุปกรณ์ */
function techOf(id: string) {
  if (id.startsWith('ups')) return id === 'ups-1' ? 'tech1' : 'tech4'
  if (id.startsWith('battery')) return ['battery-1', 'battery-3'].includes(id) ? 'tech1' : 'tech4'
  return id.startsWith('chiller') ? 'tech2' : 'tech3'
}

/** แผนวันตรวจ: [deviceId, เลื่อนเดือน (-1 / 0 / +1), วันที่] */
const SEED_PLAN: [string, number, number][] = [
  // เดือนที่แล้ว
  ['ups-1', -1, 3], ['battery-1', -1, 3], ['battery-2', -1, 10], ['battery-3', -1, 17], ['ups-2', -1, 18], ['battery-4', -1, 24],
  ['chiller-5', -1, 5], ['chiller-1', -1, 8], ['elec-1', -1, 9], ['chiller-6', -1, 12], ['chiller-7', -1, 12], ['chiller-2', -1, 15],
  ['elec-2', -1, 16], ['chiller-3', -1, 22], ['chiller-4', -1, 22], ['elec-3', -1, 23], ['elec-4', -1, 23],
  // เดือนปัจจุบัน
  ['ups-1', 0, 4], ['battery-1', 0, 4], ['ups-2', 0, 5], ['battery-2', 0, 5], ['battery-3', 0, 7],
  ['ups-1', 0, 9], ['battery-4', 0, 9], ['ups-2', 0, 11], ['battery-1', 0, 11], ['ups-2', 0, 20], ['battery-3', 0, 20],
  ['elec-3', 0, 6], ['elec-1', 0, 12], ['chiller-1', 0, 13], ['chiller-2', 0, 14], ['chiller-3', 0, 17], ['elec-4', 0, 18],
  ['chiller-4', 0, 22], ['elec-2', 0, 24], ['chiller-5', 0, 25], ['elec-3', 0, 26], ['chiller-6', 0, 27], ['chiller-7', 0, 28],
  // เดือนหน้า
  ['ups-1', 1, 2], ['battery-1', 1, 2], ['battery-2', 1, 9], ['battery-3', 1, 16], ['ups-2', 1, 16], ['battery-4', 1, 23],
  ['chiller-1', 1, 6], ['elec-1', 1, 8], ['chiller-6', 1, 10], ['chiller-7', 1, 10], ['chiller-2', 1, 13], ['elec-2', 1, 15],
  ['chiller-3', 1, 20], ['chiller-4', 1, 20], ['elec-3', 1, 22], ['elec-4', 1, 22], ['chiller-5', 1, 27],
]
// รายการที่ user1 / admin1 เป็นผู้แจ้ง (admin1 = Super Admin จึงเห็นในหน้า My Request; Viewer ไม่มีหน้า My Request)
const USER1_REQUESTS = new Set(['ups-1|0|9', 'battery-1|0|11', 'ups-2|0|20'])
const ADMIN1_REQUESTS = new Set(['chiller-1|0|13', 'elec-3|0|26', 'chiller-6|1|10'])

const emptySig = () => ({ company: '', name: '', signature: '', date: '' })

/** ผลตรวจฟอร์มไฟฟ้าสมมติ: ส่วนใหญ่ "ปกติ" มี "ต้องปรับปรุง" บางข้อ */
function seedInspection(form: readonly InspectionField[], done: boolean, rnd: () => number) {
  const out: Record<string, InspectionValue> = {}
  for (const row of form) {
    if (row.kind === 'header') continue
    const v: InspectionValue = {}
    if (row.kind === 'status' || row.kind === 'ohm') v.status = done ? (rnd() < 0.12 ? 'ต้องปรับปรุง' : 'ปกติ') : ''
    if (row.kind === 'text') v.text = done ? (row.k === 'tr_v' ? '22 kV / 416 V' : 'Dyn11') : ''
    if (row.kind === 'ohm') v.text = done ? (2 + Math.round(rnd() * 30) / 10).toString() : ''
    if (row.kind === 'options') v.checked = done && row.opts ? [row.opts[Math.floor(rnd() * row.opts.length)]] : []
    if (row.installed) v.installed = done ? rnd() < 0.85 : false
    if (row.other) v.otherText = ''
    out[row.k] = v
  }
  return out
}

/** สร้างฐานข้อมูลจำลองชุดแรก (วันที่อิงจากเดือนปัจจุบัน) */
export function buildSeed(): MockDb {
  const now = new Date()
  const Y = now.getFullYear()
  const M = now.getMonth()
  const today = ymd(now)
  const dateOf = (off: number, day: number) => {
    const first = new Date(Y, M + off, 1)
    const last = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate()
    first.setDate(Math.min(day, last))
    return ymd(first)
  }
  let seed = 12345
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0
    return seed / 4294967296
  }
  const pick = <T,>(arr: T[]) => arr[Math.floor(rnd() * arr.length)]

  const accounts: MockAccount[] = SEED_ACCOUNTS.map((a, i) => ({ id: 'A' + String(i + 1).padStart(3, '0'), active: true, avatar: '', ...a }))
  const acc = (u: string) => accounts.find((a) => a.username === u)!
  const devices: MockDb['devices'] = {}
  DEVICES.forEach((d) => (devices[d.id] = { model: d.model, sn: d.sn, location: d.location }))

  let attSeq = 1
  const attId = () => 'S' + attSeq++
  const seedAtt = (key: string, size: number, name?: string): MockAttachment => ({
    id: attId(),
    name: name ?? SEED_FILES[key].name,
    mime: SEED_FILES[key].mime,
    size,
    src: 'seed',
    key,
  })

  const records: MockRecord[] = SEED_PLAN.map(([devId, off, day], idx) => {
    const dev = DEVICES.find((d) => d.id === devId)!
    const date = dateOf(off, day)
    const recent = date < today && date >= dateOf(0, now.getDate() - 7) // ผ่านมาไม่เกิน 7 วัน
    // งานที่เพิ่งผ่านมาบางส่วน = ช่างส่งแล้ว รอ Admin ยืนยัน (ให้เห็นตัวอย่างสถานะ รอการยืนยัน)
    const status: MaintenanceRecord['status'] =
      recent && idx % 2 === 0 ? 'รอการยืนยัน' : date < today ? 'เสร็จสิ้น' : date === today ? 'กำลังดำเนินการ' : 'รอดำเนินการ'
    const done = status === 'เสร็จสิ้น' || status === 'รอการยืนยัน'
    const tech = acc(techOf(devId))
    const cust = acc(['user2', 'user3', 'user4', 'user1'][idx % 4])
    const key = `${devId}|${off}|${day}`
    const reqBy = USER1_REQUESTS.has(key) ? 'user1' : ADMIN1_REQUESTS.has(key) ? 'admin1' : pick(['user2', 'user3', 'user4', 'admin2', 'user2'])
    const rec: MockRecord = {
      id: 'R' + String(idx + 1).padStart(4, '0'),
      deviceId: devId,
      date,
      status,
      service: pick(serviceOptions(devId)),
      description: description(devId),
      location: dev.location,
      servicePerson: emptySig(),
      customer: emptySig(),
      inspection: {},
      images: [],
      files: [],
      createdBy: reqBy,
      createdAt: Date.now() - (SEED_PLAN.length - idx) * 3600e3,
      // ตั้งยืนยันอัตโนมัติไว้บางรายการ (3 วัน) ที่เหลือ Admin ต้องยืนยันเอง
      autoConfirmHours: idx % 3 === 0 ? 72 : null,
      submittedAt: status === 'รอการยืนยัน' ? Date.now() - 3600e3 : null,
      confirmedBy: status === 'เสร็จสิ้น' ? 'admin1' : null,
      confirmedAt: status === 'เสร็จสิ้น' ? new Date(date).getTime() : null,
    }
    if (status !== 'รอดำเนินการ') {
      rec.servicePerson = { company: tech.company, name: `${tech.firstName} ${tech.lastName}`, signature: done ? sigSvg(tech.firstName) : '', date: done ? date : '' }
    }
    if (done) {
      rec.customer = { company: cust.company, name: `${cust.firstName} ${cust.lastName}`, signature: sigSvg(cust.firstName + 'x'), date }
      images(devId)
        .slice(0, 2 + (idx % 2))
        .forEach((k, n) => rec.images.push(seedAtt(k, [2516582, 1887437, 3250585][n % 3], n === 0 ? undefined : SEED_FILES[k].name.replace('.jpg', ` (${n + 1}).jpg`))))
      const docs = ['doc_pdf', 'doc_xlsx', 'doc_docx']
      docs.slice(0, 1 + (idx % 3)).forEach((k) => rec.files.push(seedAtt(k, [2516582, 866304, 1258291][docs.indexOf(k)])))
    } else if (status === 'กำลังดำเนินการ') {
      rec.images.push(seedAtt(images(devId)[0], 2097152))
    }
    const form = FORMS[dev.form]
    if (form && status !== 'รอดำเนินการ') rec.inspection = seedInspection(form, done, rnd)
    return rec
  })

  return { version: 1, accounts, devices, records, seq: { rec: records.length + 1, acc: accounts.length + 1 } }
}
