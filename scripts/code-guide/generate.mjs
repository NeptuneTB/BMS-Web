#!/usr/bin/env node
/**
 * สร้างคู่มืออ่านโค้ด docs/code-guide/ จากโค้ดจริง
 *
 * - คำอธิบายภาพรวมของแต่ละไฟล์: scripts/code-guide/descriptions.json (เขียนด้วยมือ)
 * - หน้าแรกของคู่มือ: scripts/code-guide/intro.md (เขียนด้วยมือ)
 * - ส่วนที่เหลือคำนวณจากโค้ดทุกครั้ง: รายการฟังก์ชัน / class / ชนิดข้อมูล + คอมเมนต์เหนือแต่ละตัว,
 *   เลขบรรทัด, route ของ API, ไฟล์ที่ import และไฟล์ที่ถูก import
 *
 * รัน:  npm run docs:guide            สร้าง / อัปเดตคู่มือ
 *       npm run docs:guide -- --check  ตรวจว่าคู่มือตรงกับโค้ด (ไม่แก้ไฟล์, exit 1 ถ้าไม่ตรง)
 */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, join, posix, relative } from 'node:path'
import ts from 'typescript'

const ROOT = join(import.meta.dirname, '../..')
const OUT = 'docs/code-guide'
const DATA = 'scripts/code-guide'
const CHECK = process.argv.includes('--check')

/* ---------- ไฟล์ที่มีหน้าในคู่มือ ---------- */

const SKIP = [
  /\.(md|png|jpe?g|svg|ttf|otf|ico|woff2?|pdf|zip|xlsx|docx)$/i,
  /package-lock\.json$/,
  /\/generated\//,
  /\/mocks\/assets\//,
  /\.gitkeep$/,
  /^docs\//,
  /^scripts\/code-guide\//,
]

const files = execFileSync('git', ['ls-files'], { cwd: ROOT, encoding: 'utf8' })
  .split('\n')
  .filter(Boolean)
  .filter((f) => existsSync(join(ROOT, f)) && !SKIP.some((re) => re.test(f)))
  .sort()
const fileSet = new Set(files)

const descriptions = JSON.parse(readFileSync(join(ROOT, DATA, 'descriptions.json'), 'utf8'))
const intro = readFileSync(join(ROOT, DATA, 'intro.md'), 'utf8').trimEnd()

/* ---------- ตัวช่วย ---------- */

const read = (f) => readFileSync(join(ROOT, f), 'utf8')
const lang = (f) => {
  if (/Dockerfile$/.test(f)) return 'dockerfile'
  if (/\.env\.example$|\.sh$|\.cron$/.test(f)) return 'bash'
  if (/\.(conf|template|inc)$/.test(f)) return 'nginx'
  const ext = f.split('.').pop()
  return { ts: 'ts', tsx: 'tsx', js: 'js', mjs: 'js', cjs: 'js', css: 'css', prisma: 'prisma', yml: 'yaml', yaml: 'yaml', sql: 'sql', html: 'html', json: 'json', ps1: 'powershell' }[ext] ?? ''
}
const isCode = (f) => /\.(tsx?|m?js|cjs)$/.test(f)
/** ลิงก์ relative ระหว่างหน้าในคู่มือ */
const pageOf = (f) => `${f}.md`
const link = (fromPage, toPage) => posix.relative(posix.dirname(fromPage), toPage) || '.'
const oneLine = (s) => s.replace(/\s+/g, ' ').trim()
const cut = (s, n = 180) => (s.length > n ? s.slice(0, n - 1) + '…' : s)
const firstSentence = (s) => cut(oneLine(s), 220)

/** ทำความสะอาดคอมเมนต์: ตัด /** *\/ // # และ * นำหน้า */
function cleanComment(raw) {
  return raw
    .replace(/^\/\*\*?|\*\/$/g, '')
    .split('\n')
    .map((l) => l.replace(/^\s*(\*|\/\/\/?|#)\s?/, '').trimEnd())
    .join('\n')
    .trim()
}

/* ---------- อ่านไฟล์ TypeScript / JavaScript ---------- */

const EXTS = ['', '.ts', '.tsx', '.js', '.mjs', '/index.ts', '/index.tsx', '/index.js']

/** แปลง import specifier เป็นไฟล์ในโปรเจกต์ (null = ไลบรารีภายนอก) */
function resolveImport(from, spec) {
  if (spec === '@bms/shared') return 'packages/shared/src/index.ts'
  if (spec.startsWith('@bms/shared/')) return `packages/shared/src/${spec.slice(12)}.ts`
  if (!spec.startsWith('.')) return null
  const base = posix.normalize(posix.join(posix.dirname(from), spec))
  for (const e of EXTS) {
    const cand = (base + e).replace(/\.js$/, (m) => (fileSet.has(base + e) ? m : '.ts'))
    if (fileSet.has(cand)) return cand
    if (fileSet.has(base + e)) return base + e
  }
  return fileSet.has(base) ? base : `?${base}`
}

/** คอมเมนต์ที่อยู่ติดเหนือ node (ตัวที่ใกล้ที่สุด) */
function leadingComment(node, text) {
  const ranges = ts.getLeadingCommentRanges(text, node.getFullStart()) ?? []
  const r = ranges.at(-1)
  if (!r) return ''
  const raw = text.slice(r.pos, r.end)
  if (/^\/\/\s*(eslint|oxlint|@ts-|prettier)/.test(raw) || /^\/\*\s*eslint/.test(raw)) return ''
  return cleanComment(raw)
}

const HTTP = { Get: 'GET', Post: 'POST', Put: 'PUT', Patch: 'PATCH', Delete: 'DELETE' }

function decoratorsOf(node) {
  return (ts.canHaveDecorators(node) ? ts.getDecorators(node) : undefined) ?? []
}
function decoratorCall(d) {
  const e = d.expression
  if (ts.isCallExpression(e)) return { name: e.expression.getText(), args: e.arguments.map((a) => a.getText()) }
  return { name: e.getText(), args: [] }
}
const unquote = (s) => (s ?? '').replace(/^['"`]|['"`]$/g, '')

/** บรรทัดแรกของ declaration (ไม่รวม decorator / คอมเมนต์) เพื่อใช้เป็น "หน้าตา" ของฟังก์ชัน */
function signature(node, sf) {
  const start = node.getStart(sf, false)
  let from = start
  for (const d of decoratorsOf(node)) from = Math.max(from, d.getEnd())
  const hasBody = (ts.isFunctionDeclaration(node) || ts.isMethodDeclaration(node) || ts.isConstructorDeclaration(node) || ts.isGetAccessor(node)) && node.body
  // ฟังก์ชัน: ตั้งแต่ชื่อถึงก่อน { ของ body (รวมพารามิเตอร์หลายบรรทัด) · อย่างอื่น: บรรทัดแรก
  const txt = hasBody ? sf.text.slice(from, node.body.getStart(sf)) : sf.text.slice(from, node.getEnd()).trimStart().split('\n')[0]
  return cut(oneLine(txt.replace(/\s*\{$/, '')), 220)
}

const lineOf = (sf, pos) => sf.getLineAndCharacterOfPosition(pos).line + 1

function parseTs(f) {
  const text = read(f)
  const kind = f.endsWith('x') ? ts.ScriptKind.TSX : f.endsWith('.ts') ? ts.ScriptKind.TS : ts.ScriptKind.JS
  const sf = ts.createSourceFile(f, text, ts.ScriptTarget.Latest, true, kind)
  const imports = new Map() // spec -> names
  const addImport = (spec, names = []) => {
    const cur = imports.get(spec) ?? []
    imports.set(spec, [...cur, ...names])
  }
  const items = []
  const isExported = (n) => !!(ts.getCombinedModifierFlags(n) & ts.ModifierFlags.Export) || (ts.isVariableDeclaration(n) && isExported(n.parent.parent))
  const isDefault = (n) => !!(ts.getCombinedModifierFlags(n) & ts.ModifierFlags.Default)

  const isFnInit = (init) => init && (ts.isArrowFunction(init) || ts.isFunctionExpression(init) || (ts.isCallExpression(init) && init.arguments.some((a) => ts.isArrowFunction(a) || ts.isFunctionExpression(a))))

  /** ฟังก์ชันย่อยที่ประกาศตรง ๆ ใน body (ชั้นเดียว) */
  function innerFns(body) {
    const out = []
    if (!body || !ts.isBlock(body)) return out
    for (const st of body.statements) {
      if (ts.isFunctionDeclaration(st) && st.name) out.push({ kind: 'ฟังก์ชันย่อย', name: st.name.text, line: lineOf(sf, st.getStart(sf)), sig: signature(st, sf), doc: leadingComment(st, text) })
      else if (ts.isVariableStatement(st))
        for (const d of st.declarationList.declarations)
          if (ts.isIdentifier(d.name) && (d.initializer && (ts.isArrowFunction(d.initializer) || ts.isFunctionExpression(d.initializer))))
            out.push({ kind: 'ฟังก์ชันย่อย', name: d.name.text, line: lineOf(sf, st.getStart(sf)), sig: cut(oneLine(st.getText(sf).split('\n')[0]), 220), doc: leadingComment(st, text) })
    }
    return out
  }

  function visitTop(st) {
    if (ts.isImportDeclaration(st)) {
      const names = []
      const c = st.importClause
      if (c?.name) names.push(c.name.text)
      if (c?.namedBindings && ts.isNamedImports(c.namedBindings)) for (const e of c.namedBindings.elements) names.push(e.name.text)
      if (c?.namedBindings && ts.isNamespaceImport(c.namedBindings)) names.push(`* as ${c.namedBindings.name.text}`)
      addImport(st.moduleSpecifier.text, names)
      return
    }
    if (ts.isExportDeclaration(st)) {
      if (st.moduleSpecifier) {
        const names = st.exportClause && ts.isNamedExports(st.exportClause) ? st.exportClause.elements.map((e) => e.name.text) : ['*']
        addImport(st.moduleSpecifier.text, names)
        items.push({ kind: 'ส่งต่อ (re-export)', name: names.join(', '), line: lineOf(sf, st.getStart(sf)), sig: cut(oneLine(st.getText(sf)), 220), doc: leadingComment(st, text), exported: true })
      }
      return
    }
    const base = (node, kind, name, extra = {}) => ({
      kind,
      name,
      line: lineOf(sf, node.getStart(sf)),
      sig: signature(node, sf),
      doc: leadingComment(node, text),
      exported: isExported(node),
      def: isDefault(node),
      ...extra,
    })
    if (ts.isFunctionDeclaration(st)) {
      const name = st.name?.text ?? 'default'
      const isComp = /^[A-Z]/.test(name) && f.endsWith('.tsx')
      items.push(base(st, isComp ? 'Component (หน้าจอ / ชิ้นส่วน)' : 'ฟังก์ชัน', name, { children: innerFns(st.body) }))
    } else if (ts.isClassDeclaration(st)) {
      const decs = decoratorsOf(st).map(decoratorCall)
      const ctrl = decs.find((d) => d.name === 'Controller')
      const prefix = ctrl ? unquote(ctrl.args[0]) : null
      const children = []
      for (const m of st.members) {
        if (!(ts.isMethodDeclaration(m) || ts.isConstructorDeclaration(m) || ts.isGetAccessor(m))) continue
        const mdecs = decoratorsOf(m).map(decoratorCall)
        const http = mdecs.find((d) => HTTP[d.name])
        let route
        if (http) route = `${HTTP[http.name]} /api/v1/${[prefix, unquote(http.args[0])].filter(Boolean).join('/')}`.replace(/\/+$/, '')
        const perms = mdecs.filter((d) => d.name === 'RequirePermissions').flatMap((d) => d.args)
        const pub = mdecs.some((d) => d.name === 'Public')
        const other = mdecs.filter((d) => /^(Cron|Interval|OnEvent|Processor|Process|Roles|Audit)$/.test(d.name)).map((d) => `@${d.name}(${d.args.join(', ')})`)
        children.push({
          kind: ts.isConstructorDeclaration(m) ? 'constructor' : 'method',
          name: ts.isConstructorDeclaration(m) ? 'constructor' : m.name.getText(sf),
          line: lineOf(sf, m.getStart(sf)),
          sig: signature(m, sf),
          doc: leadingComment(m, text),
          route,
          perms,
          pub,
          other,
          isPrivate: !!(ts.getCombinedModifierFlags(m) & ts.ModifierFlags.Private),
        })
      }
      const k = ctrl ? 'Controller (รับคำขอ API)' : decs.some((d) => d.name === 'Module') ? 'Module (ทะเบียนโมดูล)' : decs.some((d) => d.name === 'Injectable') ? 'Service / Provider' : 'Class'
      items.push(base(st, k, st.name?.text ?? 'default', { children, prefix }))
    } else if (ts.isVariableStatement(st)) {
      for (const d of st.declarationList.declarations) {
        if (!ts.isIdentifier(d.name)) continue
        const fn = isFnInit(d.initializer)
        if (!fn && !isExported(d)) continue
        const isComp = fn && /^[A-Z]/.test(d.name.text) && f.endsWith('.tsx')
        const node = st
        items.push({
          kind: isComp ? 'Component (หน้าจอ / ชิ้นส่วน)' : fn ? 'ฟังก์ชัน' : 'ค่าคงที่ / ตัวแปร',
          name: d.name.text,
          line: lineOf(sf, node.getStart(sf)),
          sig: cut(oneLine(st.getText(sf).split('\n')[0]), 220),
          doc: leadingComment(node, text),
          exported: isExported(d),
          children: fn && d.initializer && (ts.isArrowFunction(d.initializer) || ts.isFunctionExpression(d.initializer)) ? innerFns(d.initializer.body) : [],
        })
      }
    } else if (ts.isInterfaceDeclaration(st) || ts.isTypeAliasDeclaration(st)) {
      if (!isExported(st)) return
      items.push(base(st, 'ชนิดข้อมูล (type)', st.name.text, { sig: cut(oneLine(st.getText(sf).split('\n')[0]), 220) }))
    } else if (ts.isEnumDeclaration(st)) {
      items.push(base(st, 'Enum (ตัวเลือกตายตัว)', st.name.text, { sig: cut(oneLine(st.getText(sf).split('\n')[0]), 220) }))
    } else if (ts.isExportAssignment(st)) {
      items.push({ kind: 'ส่งออกหลัก (export default)', name: 'default', line: lineOf(sf, st.getStart(sf)), sig: cut(oneLine(st.getText(sf).split('\n')[0]), 220), doc: leadingComment(st, text), exported: true })
    } else if (ts.isExpressionStatement(st)) {
      // await bootstrap() / describe('...') ฯลฯ
      const t = oneLine(st.getText(sf).split('\n')[0])
      if (/^(describe|test|it)\(/.test(t) || /^(await )?\w+\(\);?$/.test(t))
        items.push({ kind: /^(describe|test|it)\(/.test(t) ? 'ชุดทดสอบ' : 'คำสั่งเริ่มทำงาน', name: cut(t, 80), line: lineOf(sf, st.getStart(sf)), sig: cut(t, 220), doc: leadingComment(st, text) })
    }
  }
  sf.statements.forEach(visitTop)

  // dynamic import('...') (เช่น lazy load หน้า)
  const walk = (n) => {
    if (ts.isCallExpression(n) && n.expression.kind === ts.SyntaxKind.ImportKeyword && n.arguments[0] && ts.isStringLiteral(n.arguments[0])) addImport(n.arguments[0].text, ['(โหลดเมื่อใช้)'])
    ts.forEachChild(n, walk)
  }
  walk(sf)
  return { imports, items, lines: sf.getLineStarts().length }
}

/* ---------- อ่านไฟล์ชนิดอื่น ---------- */

/** หาคอมเมนต์ # / // ที่อยู่ติดเหนือบรรทัด i */
function commentAbove(lines, i, mark = /^\s*(#|\/\/)/) {
  const out = []
  for (let j = i - 1; j >= 0 && mark.test(lines[j]) && !/^\s*#!/.test(lines[j]); j--) out.unshift(lines[j].replace(/^\s*(#+|\/\/\/?)\s?/, ''))
  return out.join('\n').trim()
}

function parseOther(f) {
  const text = read(f)
  const lines = text.split('\n')
  const items = []
  const push = (kind, name, i, doc = '') => items.push({ kind, name, line: i + 1, sig: cut(lines[i].trim(), 220), doc })
  if (/\.(sh)$/.test(f) || f.endsWith('.cron')) {
    lines.forEach((l, i) => {
      const m = l.match(/^\s*(?:function\s+)?([A-Za-z_][\w-]*)\s*\(\)\s*\{/)
      if (m) push('ฟังก์ชัน', m[1], i, commentAbove(lines, i))
      const c = l.match(/^\s{2}([a-z][\w-]*(?:\s*\|\s*[a-z][\w-]*)*)\)\s/)
      if (c && f.endsWith('bms.sh')) push('คำสั่ง', c[1].replace(/\s+/g, ''), i, '')
      if (f.endsWith('.cron') && /^[\d*@]/.test(l)) push('ตั้งเวลา', cut(l.trim(), 60), i, commentAbove(lines, i))
    })
  } else if (f.endsWith('.ps1')) {
    lines.forEach((l, i) => {
      const m = l.match(/^\s*function\s+([\w-]+)/i)
      if (m) push('ฟังก์ชัน', m[1], i, commentAbove(lines, i))
    })
  } else if (f.endsWith('.prisma')) {
    lines.forEach((l, i) => {
      const m = l.match(/^(model|enum|generator|datasource)\s+(\w+)/)
      if (m) push({ model: 'ตาราง (model)', enum: 'Enum (ตัวเลือกตายตัว)', generator: 'ตัวสร้างโค้ด', datasource: 'ฐานข้อมูล' }[m[1]], m[2], i, commentAbove(lines, i))
    })
  } else if (f.endsWith('.sql')) {
    lines.forEach((l, i) => {
      const m = l.match(/^(CREATE (?:UNIQUE )?(?:TABLE|TYPE|INDEX|EXTENSION)(?: IF NOT EXISTS)?|ALTER TABLE)\s+("?[\w."]+"?)/i)
      if (m && !/INDEX/i.test(m[1])) push(m[1].replace(/ IF NOT EXISTS/i, ''), m[2].replace(/"/g, ''), i, commentAbove(lines, i, /^\s*--/).replace(/^-+\s?/gm, ''))
    })
  } else if (/docker-compose\.ya?ml$/.test(f)) {
    let inServices = false
    lines.forEach((l, i) => {
      if (/^services:/.test(l)) inServices = true
      else if (/^\S/.test(l)) inServices = false
      const m = l.match(/^ {2}([\w-]+):\s*$/)
      if (m && inServices) push('service (container)', m[1], i, commentAbove(lines, i))
      const v = l.match(/^([\w-]+):\s*$/)
      if (v && v[1] === 'volumes') push('ที่เก็บข้อมูลถาวร (volumes)', 'volumes', i, commentAbove(lines, i))
    })
  } else if (/\.ya?ml$/.test(f)) {
    lines.forEach((l, i) => {
      const m = l.match(/^([\w-]+):/)
      if (m) push('หัวข้อ', m[1], i, commentAbove(lines, i))
    })
  } else if (/Dockerfile$/.test(f)) {
    lines.forEach((l, i) => {
      const m = l.match(/^FROM\s+(\S+)(?:\s+AS\s+(\S+))?/i)
      if (m) push('ขั้นตอน build (stage)', m[2] ?? m[1], i, commentAbove(lines, i))
    })
  } else if (/\.(conf|template|inc)$/.test(f)) {
    lines.forEach((l, i) => {
      const m = l.match(/^\s*(server|location|limit_req_zone|map|upstream)\b\s*([^{;]*)/)
      if (m) push(m[1], (m[1] + ' ' + m[2]).trim(), i, commentAbove(lines, i))
    })
  } else if (/\.env\.example$/.test(f)) {
    lines.forEach((l, i) => {
      const m = l.match(/^([A-Z][A-Z0-9_]*)=(.*)$/)
      if (m) push('ค่าตั้ง', m[1], i, commentAbove(lines, i))
    })
  } else if (f.endsWith('.css')) {
    lines.forEach((l, i) => {
      if (/^(:root|@media|@font-face|@keyframes|@layer|@import)/.test(l)) push('กลุ่มสไตล์', cut(l.replace(/\{\s*$/, '').trim(), 80), i, commentAbove(lines, i, /^\s*\/\*/))
    })
  } else if (f.endsWith('package.json')) {
    try {
      const pkg = JSON.parse(text)
      for (const [k, v] of Object.entries(pkg.scripts ?? {})) {
        const i = lines.findIndex((l) => l.includes(`"${k}":`))
        items.push({ kind: 'คำสั่ง npm run', name: k, line: i + 1, sig: cut(v, 220), doc: '' })
      }
    } catch {}
  }
  return { imports: new Map(), items, lines: lines.length - (text.endsWith('\n') ? 1 : 0) }
}

/* ---------- วิเคราะห์ทุกไฟล์ ---------- */

const info = new Map()
for (const f of files) info.set(f, isCode(f) ? parseTs(f) : parseOther(f))

const usedBy = new Map(files.map((f) => [f, new Set()]))
for (const [f, { imports }] of info)
  for (const spec of imports.keys()) {
    const r = resolveImport(f, spec)
    if (r && fileSet.has(r)) usedBy.get(r).add(f)
  }

if (process.argv.includes('--digest')) {
  // สรุปสั้นของทุกไฟล์ (ชื่อฟังก์ชัน + คอมเมนต์) ไว้ช่วยเขียน descriptions.json
  for (const [f, { items, lines }] of info) {
    if (process.argv.includes('--missing') && descriptions[f]) continue
    const parts = items.slice(0, 8).map((i) => `${i.name}${i.doc ? ': ' + cut(oneLine(i.doc), 90) : ''}`)
    console.log(`${f} (${lines}) | ${parts.join(' ; ')}`)
  }
  process.exit(0)
}

/* ---------- สร้างหน้า ---------- */

const out = new Map() // path -> content
const missing = []

function describe(f) {
  const d = descriptions[f]
  if (d) return d
  missing.push(f)
  const first = info.get(f).items.find((i) => i.doc)
  return first ? first.doc : '(ยังไม่มีคำอธิบาย — เพิ่มใน scripts/code-guide/descriptions.json)'
}

function renderItem(it, page, real, level = 3) {
  const h = '#'.repeat(level)
  const tags = [it.kind]
  if (it.exported) tags.push(it.def ? 'export default' : 'export')
  const lines = [`${h} \`${it.name}\``, '', `${tags.join(' · ')} · [บรรทัด ${it.line}](${link(page, real)}#L${it.line})`, '']
  if (it.route) lines.push(`**API:** \`${it.route}\`${it.pub ? ' (ไม่ต้องล็อกอิน)' : ''}${it.perms?.length ? ` — ต้องมีสิทธิ์ ${it.perms.map((p) => `\`${unquote(p)}\``).join(', ')}` : ''}`, '')
  else if (it.perms?.length) lines.push(`ต้องมีสิทธิ์ ${it.perms.map((p) => `\`${p}\``).join(', ')}`, '')
  if (it.other?.length) lines.push(`ตั้งค่า: ${it.other.map((o) => `\`${o}\``).join(' ')}`, '')
  lines.push('```' + (lang(real) || ''), it.sig, '```', '')
  if (it.doc) lines.push(it.doc, '')
  return lines
}

for (const f of files) {
  const page = posix.join(OUT, pageOf(f))
  const real = f
  const { imports, items, lines } = info.get(f)
  const dir = posix.dirname(f)
  const md = []
  md.push(`# \`${f}\``, '')
  md.push(`[หน้ารวม](${link(page, posix.join(OUT, 'README.md'))}) · [โฟลเดอร์ \`${dir === '.' ? '/' : dir + '/'}\`](README.md) · ไฟล์จริง: [\`${f}\`](${link(page, real)}) · ${lines} บรรทัด`, '')
  md.push('## ไฟล์นี้ทำอะไร', '', describe(f), '')

  const local = []
  const external = []
  for (const [spec, names] of imports) {
    const r = resolveImport(f, spec)
    const nm = [...new Set(names)].filter(Boolean)
    const what = nm.length ? ` — ${nm.map((n) => `\`${n}\``).join(', ')}` : ''
    if (r && fileSet.has(r)) local.push(`- [\`${r}\`](${link(page, posix.join(OUT, pageOf(r)))})${what}`)
    else if (r?.includes('/generated/prisma'))
      local.push(`- \`${spec}\` — Prisma Client ที่สร้างอัตโนมัติจาก [\`backend/prisma/schema.prisma\`](${link(page, posix.join(OUT, 'backend/prisma/schema.prisma.md'))})${what}`)
    else if (r && existsSync(join(ROOT, r.slice(1)))) local.push(`- \`${spec}\` (รูป / ไฟล์ประกอบ)${what}`)
    else if (r) local.push(`- \`${spec}\` (ไม่พบไฟล์)${what}`)
    else external.push(`\`${spec}\``)
  }
  const users = [...usedBy.get(f)].sort()
  if (local.length || external.length || users.length) {
    md.push('## เชื่อมกับไฟล์อื่น', '')
    if (local.length) md.push('**ใช้ของจากไฟล์ในโปรเจกต์**', '', ...local, '')
    if (external.length) md.push(`**ใช้ไลบรารีภายนอก:** ${[...new Set(external)].join(', ')}`, '')
    if (users.length) md.push('**ไฟล์ที่เรียกใช้ไฟล์นี้**', '', ...users.map((u) => `- [\`${u}\`](${link(page, posix.join(OUT, pageOf(u)))})`), '')
    else if (isCode(f)) md.push('**ไฟล์ที่เรียกใช้ไฟล์นี้:** ไม่มีไฟล์ไหน import โดยตรง (เป็นจุดเริ่มต้น, ไฟล์ทดสอบ หรือถูกเรียกจากเครื่องมือ)', '')
  }

  if (items.length) {
    md.push(isCode(f) ? '## ฟังก์ชัน / ส่วนประกอบในไฟล์' : '## ส่วนประกอบในไฟล์', '')
    if (isCode(f)) md.push('เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง', '')
    if (isCode(f)) {
      for (const it of items) {
        md.push(...renderItem(it, page, real))
        for (const c of it.children ?? []) {
          if ((c.isPrivate || c.kind === 'constructor') && !c.doc) continue
          md.push(...renderItem({ ...c, name: `${it.name}.${c.name}`.replace(/^(.+)\.(.+)$/, it.kind.startsWith('Component') || it.kind === 'ฟังก์ชัน' ? '$1 › $2' : '$1.$2') }, page, real, 4))
        }
      }
    } else {
      md.push('| ส่วน | บรรทัด | คำอธิบาย |', '|---|---|---|')
      for (const it of items) md.push(`| ${it.kind}: \`${it.name.replace(/\|/g, '\\|')}\` | [${it.line}](${link(page, real)}#L${it.line}) | ${oneLine(it.doc || (it.kind === 'คำสั่ง npm run' ? '`' + it.sig + '`' : '')).replace(/\|/g, '\\|')} |`)
      md.push('')
    }
  }
  out.set(page, md.join('\n').trimEnd() + '\n')
}

/* ---------- สารบัญโฟลเดอร์ ---------- */

const dirs = new Map() // dir -> { files:[], subdirs:Set }
const ensure = (d) => dirs.get(d) ?? (dirs.set(d, { files: [], subdirs: new Set() }), dirs.get(d))
for (const f of files) {
  const d = posix.dirname(f)
  ensure(d).files.push(f)
  let cur = d
  while (cur !== '.') {
    const p = posix.dirname(cur)
    ensure(p).subdirs.add(cur)
    cur = p
  }
}
const countFiles = (d) => files.filter((f) => d === '.' || f.startsWith(d + '/')).length

for (const [d, { files: fs, subdirs }] of dirs) {
  if (d === '.') continue
  const page = posix.join(OUT, d, 'README.md')
  const parent = posix.dirname(d)
  const md = [`# \`${d}/\``, '', `[หน้ารวม](${link(page, posix.join(OUT, 'README.md'))}) · [โฟลเดอร์แม่](${link(page, posix.join(OUT, parent === '.' ? '' : parent, 'README.md'))})`, '']
  if (descriptions[d + '/']) md.push(descriptions[d + '/'], '')
  if (subdirs.size) {
    md.push('## โฟลเดอร์ย่อย', '', '| โฟลเดอร์ | จำนวนไฟล์ | มีอะไร |', '|---|---|---|')
    for (const s of [...subdirs].sort()) md.push(`| [\`${posix.basename(s)}/\`](${posix.basename(s)}/README.md) | ${countFiles(s)} | ${firstSentence(descriptions[s + '/'] ?? '')} |`)
    md.push('')
  }
  if (fs.length) {
    md.push('## ไฟล์', '', '| ไฟล์ | ทำอะไร |', '|---|---|')
    for (const f of fs.sort()) md.push(`| [\`${posix.basename(f)}\`](${posix.basename(f)}.md) | ${firstSentence(describe(f)).replace(/\|/g, '\\|')} |`)
    md.push('')
  }
  out.set(page, md.join('\n').trimEnd() + '\n')
}

/* ---------- หน้าแรก ---------- */
{
  const root = dirs.get('.')
  const md = [intro, '', '---', '', '## สารบัญทั้งหมด', '']
  md.push('| โฟลเดอร์ | จำนวนไฟล์ | มีอะไร |', '|---|---|---|')
  for (const s of [...root.subdirs].sort()) md.push(`| [\`${s}/\`](${s}/README.md) | ${countFiles(s)} | ${firstSentence(descriptions[s + '/'] ?? '')} |`)
  md.push('', '**ไฟล์ที่ root ของโปรเจกต์**', '', '| ไฟล์ | ทำอะไร |', '|---|---|')
  for (const f of root.files) md.push(`| [\`${f}\`](${f}.md) | ${firstSentence(describe(f)).replace(/\|/g, '\\|')} |`)
  md.push('', `---`, '', `คู่มือนี้สร้างจากโค้ด ${files.length} ไฟล์ ด้วย \`npm run docs:guide\` — แก้คำอธิบายที่ \`scripts/code-guide/\` แล้วรันใหม่ อย่าแก้ไฟล์ใน \`docs/code-guide/\` โดยตรง`)
  out.set(posix.join(OUT, 'README.md'), md.join('\n') + '\n')
}

/* ---------- เขียน / ตรวจ ---------- */

function listExisting(dir) {
  const abs = join(ROOT, dir)
  if (!existsSync(abs)) return []
  return readdirSync(abs, { recursive: true }).map((p) => posix.join(dir, p.split('\\').join('/'))).filter((p) => statSync(join(ROOT, p)).isFile())
}

const existing = listExisting(OUT)
const stale = existing.filter((p) => !out.has(p))
const changed = [...out].filter(([p, c]) => !existsSync(join(ROOT, p)) || read(p) !== c).map(([p]) => p)

if (CHECK) {
  if (missing.length) console.log(`ไฟล์ที่ยังไม่มีคำอธิบายใน descriptions.json (${missing.length}):\n  ${[...new Set(missing)].join('\n  ')}`)
  if (changed.length || stale.length) {
    console.log(`คู่มือไม่ตรงกับโค้ด: ต้องอัปเดต ${changed.length} หน้า, ลบ ${stale.length} หน้า — รัน npm run docs:guide`)
    process.exit(1)
  }
  console.log(`คู่มือตรงกับโค้ด (${out.size} หน้า)`)
  process.exit(missing.length ? 1 : 0)
}

for (const p of stale) rmSync(join(ROOT, p))
for (const p of changed) {
  mkdirSync(dirname(join(ROOT, p)), { recursive: true })
  writeFileSync(join(ROOT, p), out.get(p))
}
const unusedDesc = Object.keys(descriptions).filter((k) => !k.endsWith('/') && !fileSet.has(k))
console.log(`code-guide: ${out.size} หน้า (เขียน ${changed.length}, ลบ ${stale.length})`)
if (missing.length) console.log(`ยังไม่มีคำอธิบาย ${new Set(missing).size} ไฟล์ — เพิ่มใน ${DATA}/descriptions.json:\n  ${[...new Set(missing)].join('\n  ')}`)
if (unusedDesc.length) console.log(`คำอธิบายของไฟล์ที่ไม่มีแล้ว (ลบออกจาก descriptions.json ได้):\n  ${unusedDesc.join('\n  ')}`)
