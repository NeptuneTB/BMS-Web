import { useRef, useState } from 'react'
import { useInfiniteQuery, useQueryClient } from '@tanstack/react-query'
import { fmtDateTime } from '@bms/shared'
import {
  deleteStoredReport,
  downloadStoredReport,
  listStoredHistory,
  renameStoredReport,
  replaceStoredReport,
  uploadStoredReport,
  type StoredReport,
  type StoredReportCat,
} from '../../api/reports.api'
import { queryKeys } from '../../api/query-keys'
import { CATEGORIES } from '../../constants/categories'
import { useClientConfig } from '../../hooks/useClientConfig'
import { usePermission } from '../../hooks/usePermission'
import { toast } from '../../hooks/useToast'
import { downloadBlob, fmtSize } from '../../utils/file'
import Button from '../ui/Button'
import ConfirmDialog from '../ui/ConfirmDialog'
import ListTable from '../ui/ListTable'
import Modal from '../ui/Modal'

const ACCEPT = '.pdf,.xlsx'
const hasAllowedExt = (name: string) => /\.(pdf|xlsx)$/i.test(name)

/** card เก็บไฟล์รายงานลง storage/NAS: เลือกหมวดหลัก แล้ว Upload (วันเวลา = ตอนอัปโหลดจริง) — ประวัติของหมวดมีปุ่ม ดาวน์โหลด / แก้ไข (แก้ชื่อ หรือทับไฟล์) / ลบ */
export default function StoredReportCard() {
  const qc = useQueryClient()
  const perm = usePermission()
  const cfg = useClientConfig()
  const uploadInput = useRef<HTMLInputElement>(null)
  const replaceInput = useRef<HTMLInputElement>(null)
  const [cat, setCat] = useState<StoredReportCat>('ups')
  const [busy, setBusy] = useState('')
  const [editing, setEditing] = useState<StoredReport | null>(null)
  const [editName, setEditName] = useState('')
  const [editFile, setEditFile] = useState<File | null>(null)
  const [deleting, setDeleting] = useState<StoredReport | null>(null)

  const history = useInfiniteQuery({
    queryKey: [...queryKeys.storedReports, 'history', cat],
    queryFn: ({ pageParam }) => listStoredHistory(cat, pageParam),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (last) => last.nextBefore ?? undefined,
  })
  const items = history.data?.pages.flatMap((p) => p.items) ?? []

  /** ตรวจนามสกุล/ขนาดฝั่งหน้าเว็บก่อนส่ง (backend ตรวจซ้ำ) — คืนข้อความผิดพลาด หรือ null ถ้าใช้ได้ */
  function checkFile(file: File) {
    if (!hasAllowedExt(file.name)) return `${file.name}: รองรับเฉพาะ .pdf และ .xlsx`
    if (file.size > cfg.maxUploadMb * 1048576) return `${file.name} ใหญ่เกิน ${cfg.maxUploadMb} MB`
    return null
  }

  /** ทำรายการ + แจ้งผล + รีเฟรชประวัติ (ไม่ reload หน้า) */
  async function run(key: string, fn: () => Promise<unknown>, okMsg: string, failMsg: string) {
    setBusy(key)
    try {
      await fn()
      toast(okMsg)
      await qc.invalidateQueries({ queryKey: queryKeys.storedReports })
      return true
    } catch (e) {
      toast(e instanceof Error ? e.message : failMsg, 'err')
      return false
    } finally {
      setBusy('')
    }
  }

  async function onUpload(file: File | undefined) {
    if (uploadInput.current) uploadInput.current.value = ''
    if (!file) return
    const bad = checkFile(file)
    if (bad) return toast(bad, 'err')
    await run('upload', () => uploadStoredReport(cat, file), 'อัปโหลดแล้ว', 'อัปโหลดไม่สำเร็จ')
  }

  async function download(v: StoredReport) {
    setBusy(`dl-${v.id}`)
    try {
      downloadBlob(await downloadStoredReport(v.id), v.name)
    } catch (e) {
      toast(e instanceof Error ? e.message : 'ดาวน์โหลดไม่สำเร็จ', 'err')
    } finally {
      setBusy('')
    }
  }

  function openEdit(v: StoredReport) {
    setEditing(v)
    setEditName(v.name)
    setEditFile(null)
  }

  function pickReplacement(file: File | undefined) {
    if (replaceInput.current) replaceInput.current.value = ''
    if (!file) return
    const bad = checkFile(file)
    if (bad) return toast(bad, 'err')
    setEditFile(file)
  }

  /** บันทึกการแก้ไข: เลือกไฟล์ใหม่ = ทับไฟล์ (ชื่อตามไฟล์ใหม่ เว้นแต่พิมพ์ชื่อเอง), ไม่เลือก = แก้ชื่ออย่างเดียว */
  async function saveEdit() {
    if (!editing) return
    const nameChanged = editName.trim() !== editing.name
    if (!editFile && !nameChanged) return setEditing(null)
    if (!editName.trim()) return toast('ชื่อไฟล์ต้องไม่ว่าง', 'err')
    const ok = await run(
      `edit-${editing.id}`,
      async () => {
        if (editFile) await replaceStoredReport(editing.id, editFile)
        if (nameChanged) await renameStoredReport(editing.id, editName.trim())
      },
      'บันทึกแล้ว',
      'บันทึกไม่สำเร็จ',
    )
    if (ok) setEditing(null)
  }

  async function confirmDelete() {
    if (!deleting) return
    const v = deleting
    setDeleting(null)
    await run(`del-${v.id}`, () => deleteStoredReport(v.id), 'ลบรายงานแล้ว', 'ลบไม่สำเร็จ')
  }

  const canManage = perm.canStoreReports()

  return (
    <div className="report-card">
      <h2>ไฟล์รายงานที่เก็บไว้</h2>
      <p>เก็บไฟล์รายงาน (.pdf / .xlsx) ของแต่ละหมวดอุปกรณ์ — วันและเวลาของรายการคือเวลาที่อัปโหลดจริง</p>
      <div className="rc-bar">
        <div className="seg" role="group" aria-label="หมวดอุปกรณ์">
          {CATEGORIES.map((c) => (
            <button key={c.key} type="button" className={`seg-btn${cat === c.key ? ' on' : ''}`} onClick={() => setCat(c.key)}>
              {c.label}
            </button>
          ))}
        </div>
        {canManage && (
          <>
            <Button variant="primary" icon="export" disabled={!!busy} onClick={() => uploadInput.current?.click()}>
              {busy === 'upload' ? 'กำลังอัปโหลด...' : 'Upload'}
            </Button>
            <input ref={uploadInput} type="file" hidden accept={ACCEPT} onChange={(e) => void onUpload(e.target.files?.[0])} />
          </>
        )}
      </div>

      <div className="rc-hist">
        <h3>ประวัติการอัปโหลด</h3>
        <ListTable
          loading={history.isLoading}
          cols={[{ label: 'อัปโหลดเมื่อ' }, { label: 'ไฟล์' }, { label: 'รูปแบบ' }, { label: 'ขนาด' }, { label: 'ผู้อัปโหลด' }, { label: 'แก้ไขล่าสุด' }, { label: '' }]}
          rows={items.map((v) => ({
            key: v.id,
            cells: [
              fmtDateTime(v.uploadedAt),
              <span key="n" className="rc-name">
                {v.name}
              </span>,
              v.format === 'pdf' ? 'PDF' : 'Excel',
              fmtSize(v.size),
              v.uploadedBy,
              v.updatedAt !== v.uploadedAt ? fmtDateTime(v.updatedAt) : '-',
              <span key="a" className="rc-actions">
                <Button variant="small" icon="download" disabled={!!busy} title="ดาวน์โหลด" onClick={() => void download(v)} />
                {canManage && <Button variant="small" icon="edit" disabled={!!busy} title="แก้ไข (แก้ชื่อ / ทับไฟล์)" onClick={() => openEdit(v)} />}
                {canManage && <Button variant="small" icon="trash" disabled={!!busy} title="ลบ" onClick={() => setDeleting(v)} />}
              </span>,
            ],
          }))}
        />
        {history.hasNextPage && (
          <div className="rc-more">
            <Button variant="small" disabled={history.isFetchingNextPage} onClick={() => void history.fetchNextPage()}>
              {history.isFetchingNextPage ? 'กำลังโหลด...' : 'โหลดเพิ่ม'}
            </Button>
          </div>
        )}
      </div>

      <Modal
        open={!!editing}
        title="แก้ไขรายงาน"
        onClose={() => setEditing(null)}
        footer={
          <>
            <Button onClick={() => setEditing(null)}>Cancel</Button>
            <Button variant="primary" disabled={!!busy} onClick={() => void saveEdit()}>
              {busy.startsWith('edit-') ? 'กำลังบันทึก...' : 'บันทึก'}
            </Button>
          </>
        }
      >
        {editing && (
          <div className="rc-edit">
            <p className="rc-hint">อัปโหลดเมื่อ {fmtDateTime(editing.uploadedAt)}</p>
            <label>
              ชื่อไฟล์
              <input className="in wide" value={editName} onChange={(e) => setEditName(e.target.value)} />
            </label>
            <div className="rc-replace">
              <Button icon="export" disabled={!!busy} onClick={() => replaceInput.current?.click()}>
                เลือกไฟล์ใหม่เพื่อทับ
              </Button>
              <span>{editFile ? editFile.name : 'ยังไม่ได้เลือกไฟล์ (แก้ชื่ออย่างเดียว)'}</span>
              <input ref={replaceInput} type="file" hidden accept={ACCEPT} onChange={(e) => pickReplacement(e.target.files?.[0])} />
            </div>
            {editFile && <p className="rc-hint">ไฟล์เดิมจะถูกลบและแทนที่ด้วยไฟล์ใหม่ (กู้คืนไม่ได้)</p>}
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={!!deleting}
        danger
        title="ลบรายงาน"
        okLabel="ลบ"
        message={deleting ? `ลบ "${deleting.name}" (อัปโหลดเมื่อ ${fmtDateTime(deleting.uploadedAt)}) ถาวร — กู้คืนไม่ได้` : ''}
        onConfirm={() => void confirmDelete()}
        onCancel={() => setDeleting(null)}
      />
    </div>
  )
}
