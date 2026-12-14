import { Fragment, type MouseEvent, type ReactNode } from 'react'

/** ตัวแสดง Markdown แบบเบา (หัวข้อ / ตาราง / รายการ / **หนา** / `โค้ด` / ลิงก์ในหน้า) — ไม่ใช้ dangerouslySetInnerHTML */

/** ทำ id ของหัวข้อแบบเดียวกับ GitHub เพื่อให้ลิงก์สารบัญ (#...) ใช้ได้ */
function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N} -]/gu, '')
    .replace(/ /g, '-')
}

const INLINE = /(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/

function goTo(e: MouseEvent<HTMLAnchorElement>, id: string) {
  e.preventDefault()
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function inline(text: string): ReactNode[] {
  return text.split(INLINE).map((part, i) => {
    if (!part) return null
    if (part.startsWith('`') && part.endsWith('`')) return <code key={i}>{part.slice(1, -1)}</code>
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part)
    if (link) {
      const [, label, href] = link
      if (href.startsWith('#')) {
        const id = decodeURIComponent(href.slice(1))
        return (
          <a key={i} href={href} onClick={(e) => goTo(e, id)}>
            {label}
          </a>
        )
      }
      return <Fragment key={i}>{label}</Fragment>
    }
    return <Fragment key={i}>{part}</Fragment>
  })
}

type ListItem = { text: string; children: ListItem[] }

function renderList(items: ListItem[], ordered: boolean, key: string): ReactNode {
  const Tag = ordered ? 'ol' : 'ul'
  return (
    <Tag key={key}>
      {items.map((it, i) => (
        <li key={i}>
          {inline(it.text)}
          {it.children.length > 0 && renderList(it.children, false, `${key}-${i}`)}
        </li>
      ))}
    </Tag>
  )
}

const cells = (line: string) =>
  line
    .trim()
    .replace(/^\||\|$/g, '')
    .split('|')
    .map((c) => c.trim())

export default function Markdown({ source }: { source: string }) {
  const lines = source.replace(/\r/g, '').split('\n')
  const out: ReactNode[] = []
  let i = 0
  let k = 0

  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) {
      i++
      continue
    }

    const h = /^(#{1,4})\s+(.*)$/.exec(line)
    if (h) {
      const level = h[1].length
      const text = h[2].trim()
      const Tag = `h${level}` as 'h1' | 'h2' | 'h3' | 'h4'
      out.push(
        <Tag key={k++} id={slugify(text)}>
          {inline(text)}
        </Tag>,
      )
      i++
      continue
    }

    if (/^---+\s*$/.test(line)) {
      out.push(<hr key={k++} />)
      i++
      continue
    }

    if (line.trim().startsWith('|') && /^\s*\|?[\s:-]+(\|[\s:-]+)+\|?\s*$/.test(lines[i + 1] ?? '')) {
      const head = cells(line)
      i += 2
      const rows: string[][] = []
      while (i < lines.length && lines[i].trim().startsWith('|')) rows.push(cells(lines[i++]))
      out.push(
        <div className="manual-table" key={k++}>
          <table>
            <thead>
              <tr>
                {head.map((c, j) => (
                  <th key={j}>{inline(c)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, ri) => (
                <tr key={ri}>
                  {head.map((_, j) => (
                    <td key={j}>{inline(r[j] ?? '')}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      )
      continue
    }

    const li = /^(\s*)([-*]|\d+\.)\s+(.*)$/
    if (li.test(line)) {
      const ordered = /^\s*\d+\./.test(line)
      const root: ListItem[] = []
      let last: ListItem | null = null
      while (i < lines.length) {
        const m = li.exec(lines[i])
        if (!m) break
        const item: ListItem = { text: m[3], children: [] }
        if (m[1].length > 0 && last) last.children.push(item)
        else {
          root.push(item)
          last = item
        }
        i++
      }
      out.push(renderList(root, ordered, `l${k++}`))
      continue
    }

    const para: string[] = []
    while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|---+\s*$|\||\s*([-*]|\d+\.)\s)/.test(lines[i])) para.push(lines[i++])
    out.push(<p key={k++}>{inline(para.join(' '))}</p>)
  }

  return <>{out}</>
}
