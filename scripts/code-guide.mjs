#!/usr/bin/env node
/*
 * สร้าง "คู่มือไฟล์" ให้ทุกไฟล์โค้ดในโปรเจกต์
 *
 * ทำ 2 อย่าง:
 *   1) ใส่/อัปเดตคอมเมนต์หัวไฟล์ของทุกไฟล์: ไฟล์นี้ทำอะไร, ใช้ไฟล์ไหน, ถูกไฟล์ไหนใช้
 *   2) สร้าง docs/code-guide/file-map.md — แผนที่ไฟล์ทั้งหมดในที่เดียว
 *
 * คำอธิบายแต่ละไฟล์อยู่ใน docs/code-guide/descriptions.json (แก้ที่นั่น แล้วรันใหม่)
 * ส่วน "ใช้ไฟล์ / ถูกใช้โดย" คำนวณจากคำสั่ง import ในโค้ดทุกครั้ง จึงไม่ล้าสมัย
 *
 * รัน:  node scripts/code-guide.mjs          (อัปเดตทุกไฟล์)
 *       node scripts/code-guide.mjs --check  (แค่ตรวจว่าหัวไฟล์ตรงกับปัจจุบันหรือไม่ — ไม่แก้ไฟล์)
 */
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, normalize } from 'node:path'

const ROOT = join(import.meta.dirname, '..')
const DESC_FILE = 'docs/code-guide/descriptions.json'
const MAP_FILE = 'docs/code-guide/file-map.md'
const CHECK = process.argv.includes('--check')
const MAX_LIST = 12 // แสดงรายการในหัวไฟล์ได้สูงสุดกี่ไฟล์ (ที่เหลือดูใน file-map.md)

const BEGIN = 'คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs'
const END_MARK = '── จบคู่มือไฟล์ ──'

/* ---------- เลือกไฟล์ที่จะใส่หัว ---------- */
const files = execFileSync('git', ['ls-files'], { cwd: ROOT, encoding: 'utf8' })
  .split('\n')
  .filter(Boolean)
  .filter((f) => existsSync(join(ROOT, f)))
  .filter((f) => !f.startsWith('docs/') && !f.startsWith('scripts/') && !f.includes('/mocks/assets/'))
  .filter((f) => commentStyle(f))

/** รูปแบบคอมเมนต์ตามชนิดไฟล์ (null = ใส่คอมเมนต์ไม่ได้ เช่น JSON) */
function commentStyle(f) {
  if (/\.(ts|tsx|js|mjs|css)$/.test(f)) return 'block'
  if (/\.prisma$/.test(f)) return 'slash'
  if (/\.(ya?ml|sh|conf)$|Dockerfile$|\.env\.example$/.test(f)) return 'hash'
  if (/\.sql$/.test(f)) return 'dash'
  if (/\.html$/.test(f)) return 'html'
  return null
}

/* ---------- คำอธิบาย ---------- */
const descriptions = JSON.parse(readFileSync(join(ROOT, DESC_FILE), 'utf8'))

/** ชื่อโมดูล backend เป็นภาษาคน */
const MODULE_TH = {
  attachments: 'ไฟล์แนบ (รูป/เอกสาร)',
  'audit-logs': 'บันทึกการใช้งาน (ใครทำอะไรเมื่อไร)',
  auth: 'การเข้าสู่ระบบ',
  dashboard: 'หน้าสรุปตัวเลข (Dashboard)',
  equipment: 'อุปกรณ์',
  'equipment-catalog': 'ข้อมูลอ้างอิงของอุปกรณ์ (หมวด / ชนิด / รุ่น)',
  health: 'การตรวจว่าระบบยังทำงานปกติ',
  'inspection-occurrences': 'รอบตรวจ / Request / ปฏิทิน',
  'inspection-templates': 'แม่แบบ Checklist',
  'maintenance-plans': 'แผนบำรุงรักษา',
  notifications: 'การแจ้งเตือน (กระดิ่ง)',
  outbox: 'คิวงานเบื้องหลัง (Outbox)',
  reports: 'รายงาน',
  'roles-permissions': 'บทบาทและสิทธิ์',
  seed: 'ข้อมูลตั้งต้น',
  settings: 'ค่าตั้งระบบ',
  users: 'บัญชีผู้ใช้',
  'work-orders': 'งานซ่อม (Work Order)',
}

/** คำอธิบายสำรองตามรูปแบบชื่อไฟล์ (ใช้เมื่อไม่มีใน descriptions.json) */
function fallbackDescription(f) {
  const m = f.match(/^backend\/src\/modules\/([^/]+)\/(.+)$/)
  if (!m) return null
  const mod = MODULE_TH[m[1]] ?? m[1]
  const rest = m[2]
  if (rest.endsWith('.module.ts'))
    return `ประกอบร่างโมดูล "${mod}" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts`
  if (rest.endsWith('.controller.ts'))
    return `ประตูรับคำขอจากหน้าเว็บของ "${mod}" — กำหนดว่า URL ไหน (เช่น GET / POST) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง`
  if (rest.endsWith('.service.ts'))
    return `ตัวทำงานหลักของ "${mod}" — เก็บกฎและขั้นตอนทางธุรกิจ (เช่น ตรวจเงื่อนไขก่อนบันทึก) แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ยังเป็น TODO`
  if (rest.endsWith('.repository.ts'))
    return `ตัวติดต่อฐานข้อมูลของ "${mod}" — รวมคำสั่งอ่าน/เพิ่ม/แก้/ลบข้อมูลในตาราง ให้ service เรียกใช้โดยไม่ต้องรู้รายละเอียดของฐานข้อมูล ตอนนี้ยังเป็น TODO`
  if (rest.startsWith('dto/'))
    return `แบบฟอร์มข้อมูล (DTO) ของ "${mod}" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร`
  if (rest.startsWith('entities/'))
    return `รูปร่างข้อมูลของ "${mod}" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ใช้ร่วมกันในโมดูล`
  if (rest.startsWith('tests/') || rest.endsWith('.spec.ts'))
    return `ไฟล์ทดสอบอัตโนมัติของ "${mod}" — ตรวจว่า service ทำงานถูกต้อง (ตอนนี้มีแค่หัวข้อที่ต้องทดสอบ)`
  return null
}

/* ---------- คำนวณว่าไฟล์ไหน import ไฟล์ไหน ---------- */
const fileSet = new Set(files)
const uses = new Map(files.map((f) => [f, new Set()]))
const usedBy = new Map(files.map((f) => [f, new Set()]))

/** แปลง path ใน import (แบบ relative) เป็นไฟล์จริงในโปรเจกต์ */
function resolveImport(from, spec) {
  if (!spec.startsWith('.')) return null
  const base = normalize(join(dirname(from), spec)).replace(/\.js$/, '')
  const candidates = [base, `${base}.ts`, `${base}.tsx`, `${base}.js`, `${base}/index.ts`, `${base}/index.tsx`]
  return candidates.find((c) => fileSet.has(c)) ?? null
}

const IMPORT_RE = /(?:import|export)\s[^'"]*?from\s*['"]([^'"]+)['"]|import\s*\(\s*['"]([^'"]+)['"]\s*\)|import\s+['"]([^'"]+)['"]/g
for (const f of files) {
  if (!/\.(ts|tsx|js|mjs)$/.test(f)) continue
  const src = stripHeader(readFileSync(join(ROOT, f), 'utf8'), f)
  for (const m of src.matchAll(IMPORT_RE)) {
    const target = resolveImport(f, m[1] ?? m[2] ?? m[3])
    if (target && target !== f) {
      uses.get(f).add(target)
      usedBy.get(target).add(f)
    }
  }
}

/* ---------- สร้างข้อความหัวไฟล์ ---------- */
/** ตัด prefix ให้ path สั้นลง (frontend/src/x -> x ถ้าอยู่ฝั่งเดียวกัน) */
function short(path, from) {
  for (const p of ['frontend/src/', 'backend/src/']) if (path.startsWith(p) && from.startsWith(p)) return path.slice(p.length)
  return path
}

function describe(f) {
  return descriptions[f] ?? fallbackDescription(f) ?? '(ยังไม่มีคำอธิบาย — เพิ่มได้ที่ docs/code-guide/descriptions.json)'
}

function listLines(title, set, f) {
  const arr = [...set].sort()
  if (!arr.length) return []
  const shown = arr.slice(0, MAX_LIST).map((x) => `  - ${short(x, f)}`)
  if (arr.length > MAX_LIST) shown.push(`  - …และอีก ${arr.length - MAX_LIST} ไฟล์ (ดู docs/code-guide/file-map.md)`)
  return [title, ...shown]
}

/** ตัดบรรทัดยาวเป็นหลายบรรทัด (ภาษาไทยไม่มีช่องว่างทุกคำ จึงตัดที่ช่องว่างเท่านั้น) */
function wrap(text, width = 100) {
  const out = []
  let line = ''
  for (const word of text.split(' ')) {
    if (line && (line + ' ' + word).length > width) {
      out.push(line)
      line = word
    } else line = line ? `${line} ${word}` : word
  }
  if (line) out.push(line)
  return out
}

function headerLines(f) {
  const lines = [
    `${BEGIN} — แก้คำอธิบายที่ ${DESC_FILE} แล้วรัน node scripts/code-guide.mjs)`,
    '',
    'ไฟล์นี้ทำอะไร:',
    ...wrap(describe(f)).map((l) => `  ${l}`),
  ]
  const u = listLines('ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:', uses.get(f), f)
  const b = listLines('ไฟล์ที่เรียกใช้ไฟล์นี้:', usedBy.get(f), f)
  if (u.length) lines.push('', ...u)
  if (b.length) lines.push('', ...b)
  if (!u.length && !b.length && /\.(ts|tsx)$/.test(f)) lines.push('', 'ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)')
  lines.push(END_MARK)
  return lines
}

function render(f, lines) {
  switch (commentStyle(f)) {
    case 'block':
      return ['/*', ...lines.map((l) => (l ? ` * ${l}` : ' *')), ' */', ''].join('\n')
    case 'slash':
      return [...lines.map((l) => (l ? `// ${l}` : '//')), ''].join('\n')
    case 'hash':
      return [...lines.map((l) => (l ? `# ${l}` : '#')), ''].join('\n')
    case 'dash':
      return [...lines.map((l) => (l ? `-- ${l}` : '--')), ''].join('\n')
    case 'html':
      return ['<!--', ...lines.map((l) => (l ? `  ${l}` : '')), '-->', ''].join('\n')
  }
}

/** ลบหัวไฟล์เดิม (ถ้ามี) ออก เพื่อใส่ใหม่ */
function stripHeader(src, f) {
  const i = src.indexOf(BEGIN)
  if (i === -1) return src
  const style = commentStyle(f)
  const markEnd = src.indexOf(END_MARK, i) + END_MARK.length
  let start
  let end
  if (style === 'block') {
    start = src.lastIndexOf('/*', i)
    end = src.indexOf('*/', markEnd) + 2
  } else if (style === 'html') {
    start = src.lastIndexOf('<!--', i)
    end = src.indexOf('-->', markEnd) + 3
  } else {
    start = src.lastIndexOf('\n', i) + 1
    end = src.indexOf('\n', markEnd)
    if (end === -1) end = src.length
  }
  if (src[end] === '\n') end++
  return src.slice(0, start) + src.slice(end)
}

/** ใส่หัวไฟล์ (หลังบรรทัด shebang / <!doctype> ถ้ามี) */
function withHeader(src, f) {
  const clean = stripHeader(src, f)
  const header = render(f, headerLines(f))
  const firstNl = clean.indexOf('\n')
  const first = firstNl === -1 ? clean : clean.slice(0, firstNl)
  if (first.startsWith('#!') || /^<!doctype/i.test(first)) return `${first}\n${header}${clean.slice(firstNl + 1)}`
  return header + clean
}

/* ---------- เขียนไฟล์ ---------- */
let changed = 0
for (const f of files) {
  const path = join(ROOT, f)
  const src = readFileSync(path, 'utf8')
  const next = withHeader(src, f)
  if (next !== src) {
    changed++
    if (CHECK) console.log(`ต้องอัปเดต: ${f}`)
    else writeFileSync(path, next)
  }
}

/* ---------- file-map.md ---------- */
const groups = new Map()
for (const f of files) {
  const g = f.split('/').slice(0, f.startsWith('backend/src/modules/') ? 4 : f.split('/').length > 3 ? 3 : 2).join('/')
  if (!groups.has(g)) groups.set(g, [])
  groups.get(g).push(f)
}
const md = [
  '# แผนที่ไฟล์ (สร้างอัตโนมัติ)',
  '',
  '> ไฟล์นี้สร้างโดย `node scripts/code-guide.mjs` — ห้ามแก้เอง แก้คำอธิบายที่ `docs/code-guide/descriptions.json`',
  '> อ่านภาพรวมก่อนที่ [README.md](README.md)',
  '',
  '- **ใช้** = ไฟล์นี้ดึงไฟล์ไหนมาใช้',
  '- **ถูกใช้โดย** = ไฟล์ไหนเรียกใช้ไฟล์นี้',
  '',
]
for (const [g, fs] of [...groups].sort(([a], [b]) => a.localeCompare(b))) {
  md.push(`## \`${g}/\``, '')
  for (const f of fs.sort()) {
    md.push(`### \`${f}\``, '', describe(f), '')
    const u = [...uses.get(f)].sort()
    const b = [...usedBy.get(f)].sort()
    if (u.length) md.push(`- **ใช้:** ${u.map((x) => `\`${short(x, f)}\``).join(', ')}`)
    if (b.length) md.push(`- **ถูกใช้โดย:** ${b.map((x) => `\`${short(x, f)}\``).join(', ')}`)
    if (u.length || b.length) md.push('')
  }
}
const mdText = md.join('\n')
const mapPath = join(ROOT, MAP_FILE)
if (!existsSync(mapPath) || readFileSync(mapPath, 'utf8') !== mdText) {
  changed++
  if (CHECK) console.log(`ต้องอัปเดต: ${MAP_FILE}`)
  else writeFileSync(mapPath, mdText)
}

const missing = files.filter((f) => !descriptions[f] && !fallbackDescription(f))
if (missing.length) console.log(`ไฟล์ที่ยังไม่มีคำอธิบาย (${missing.length}):\n  ${missing.join('\n  ')}`)
console.log(CHECK ? `ไฟล์ที่ต้องอัปเดต: ${changed}` : `อัปเดตแล้ว ${changed} ไฟล์ (ทั้งหมด ${files.length} ไฟล์)`)
if (CHECK && changed) process.exit(1)
