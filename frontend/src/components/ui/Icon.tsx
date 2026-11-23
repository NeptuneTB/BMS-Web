/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   คลังไอคอนทั้งหมดของเว็บ (กระดิ่ง ดินสอ ถังขยะ ฯลฯ) เรียกด้วยชื่อ เช่น <Icon name="bell" />
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/calendar/CalendarModal.tsx
 *   - components/detail/DetailHeader.tsx
 *   - components/detail/MoreMenu.tsx
 *   - components/detail/SlidePanel.tsx
 *   - components/detail/report/DocCard.tsx
 *   - components/detail/report/ImageCard.tsx
 *   - components/detail/report/ImageViewer.tsx
 *   - components/layout/NotificationBell.tsx
 *   - components/layout/Topbar.tsx
 *   - components/ui/Avatar.tsx
 *   - components/ui/Button.tsx
 *   - components/ui/Modal.tsx
 *   - …และอีก 2 ไฟล์ (ดู docs/code-guide/file-map.md)
 * ── จบคู่มือไฟล์ ──
 */
/** path ของไอคอน SVG (viewBox 0 0 24 24) */
const ICONS = {
  bell: <path d="M12 2.5a1.6 1.6 0 0 0-1.6 1.6v.6C7.6 5.4 6 7.8 6 10.7v3.2l-1.8 3.1c-.4.7.1 1.5.9 1.5h13.8c.8 0 1.3-.8.9-1.5L18 13.9v-3.2c0-2.9-1.6-5.3-4.4-6v-.6A1.6 1.6 0 0 0 12 2.5zM9.6 20h4.8a2.4 2.4 0 0 1-4.8 0z" />,
  user: (
    <>
      <circle cx="12" cy="12" r="10.4" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="9.2" r="3.7" />
      <path d="M4.9 18.6c1.2-3 4-4.4 7.1-4.4s5.9 1.4 7.1 4.4a10.2 10.2 0 0 1-14.2 0z" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M3.5 9.6h17M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <g fill="currentColor">
        <rect x="7" y="12" width="2" height="2" />
        <rect x="11" y="12" width="2" height="2" />
        <rect x="15" y="12" width="2" height="2" />
        <rect x="7" y="15.8" width="2" height="2" />
        <rect x="11" y="15.8" width="2" height="2" />
        <rect x="15" y="15.8" width="2" height="2" />
      </g>
    </>
  ),
  copy: (
    <>
      <rect x="8" y="8" width="12" height="12" rx="1.6" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M16 8V5.6A1.6 1.6 0 0 0 14.4 4H5.6A1.6 1.6 0 0 0 4 5.6v8.8A1.6 1.6 0 0 0 5.6 16H8" fill="none" stroke="currentColor" strokeWidth="1.7" />
    </>
  ),
  chevron: <path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />,
  close: <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />,
  edit: (
    <>
      <path d="M11 4H5.6A1.6 1.6 0 0 0 4 5.6v12.8A1.6 1.6 0 0 0 5.6 20h12.8a1.6 1.6 0 0 0 1.6-1.6V13" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M17.6 3.6a1.9 1.9 0 0 1 2.7 2.7L12 14.6l-3.6.9.9-3.6z" fill="currentColor" />
    </>
  ),
  plus: <path d="M12 4v16M4 12h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />,
  check: <path d="M4.5 12.5l5 5 10-11" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />,
  reset: (
    <>
      <path d="M20 12a8 8 0 1 1-2.6-5.9" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M20 3.5v4.6h-4.6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  trash: <path d="M4 7h16M9 7V4.6h6V7M6.5 7l.9 12.4h9.2L17.5 7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />,
  menu: <path d="M4 6.5h16M4 12h16M4 17.5h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />,
  left: <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />,
  right: <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />,
}

export type IconName = keyof typeof ICONS

type IconProps = {
  name: IconName
  size?: number
}

/** ไอคอน SVG ตามชื่อ */
export default function Icon({ name, size = 18 }: IconProps) {
  return (
    <span className="ico" style={{ width: size, height: size }}>
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
        {ICONS[name]}
      </svg>
    </span>
  )
}
