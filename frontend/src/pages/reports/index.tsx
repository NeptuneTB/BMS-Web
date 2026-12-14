import { MONTH_TH, fromBE, toBE } from '@bms/shared'
import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { listEquipment } from '../../api/equipment.api'
import { queryKeys } from '../../api/query-keys'
import { exportEquipmentReport, exportMonthlyReport, type ReportFormat } from '../../api/reports.api'
import Button from '../../components/ui/Button'
import DeviceSelect from '../../components/ui/DeviceSelect'
import { toast } from '../../hooks/useToast'
import { downloadBlob } from '../../utils/file'
import { todayStr } from '../../utils/date'
import StoredReportCard from '../../components/reports/StoredReportCard'


/** ออกรายงาน PDF / Excel: สรุปงานประจำเดือน + ประวัติบำรุงรักษาของอุปกรณ์ */
export default function Reports() {
  const today = todayStr()
  const [year, setYear] = useState(toBE(Number(today.slice(0, 4))))
  const [month, setMonth] = useState(Number(today.slice(5, 7)))
  const [deviceId, setDeviceId] = useState('')
  const [from, setFrom] = useState(`${Number(today.slice(0, 4)) - 1}${today.slice(4)}`)
  const [to, setTo] = useState(today)
  const [busy, setBusy] = useState('')

  const { data: devices = [] } = useQuery({ queryKey: [...queryKeys.equipment, 'list', 'all'], queryFn: () => listEquipment() })

  async function run(key: string, fn: () => Promise<Blob>, name: string) {
    setBusy(key)
    try {
      downloadBlob(await fn(), name)
    } catch (e) {
      toast(e instanceof Error ? e.message : 'ออกรายงานไม่สำเร็จ', 'err')
    } finally {
      setBusy('')
    }
  }

  const monthly = (f: ReportFormat) =>
    run(`m-${f}`, () => exportMonthlyReport(fromBE(year), month, f), `BMS-monthly-${fromBE(year)}-${String(month).padStart(2, '0')}.${f}`)
  const equipment = (f: ReportFormat) => {
    if (!deviceId) return toast('กรุณาเลือกอุปกรณ์', 'err')
    if (from > to) return toast('วันเริ่มต้องไม่เกินวันสิ้นสุด', 'err')
    void run(`e-${f}`, () => exportEquipmentReport(deviceId, from, to, f), `BMS-equipment-${deviceId}-${from}-${to}.${f}`)
  }

  return (
    <div className="card">
      <h1 className="page-title">รายงาน</h1>
      <div className="page-body">
        <div className="report-card">
          <h2>สรุปงานประจำเดือน</h2>
          <p>Request ทุกอุปกรณ์ที่ถึงกำหนดในเดือน (สถานะ / ผู้ยืนยัน / รอบตรวจ) และ Work Order ที่เปิดในเดือน</p>
          <div className="form-row">
            <label>
              เดือน
              <select className="in" value={month} onChange={(e) => setMonth(Number(e.target.value))}>
                {MONTH_TH.map((m, i) => (
                  <option key={m} value={i + 1}>
                    {m}
                  </option>
                ))}
              </select>
            </label>
            <label>
              ปี (พ.ศ.)
              <input
                className="in"
                type="number"
                min={2543}
                max={2743}
                value={year}
                onChange={(e) => setYear(Number(e.target.value))}
                style={{ width: 110 }}
              />
            </label>
            <Button variant="primary" icon="download" disabled={!!busy} onClick={() => monthly('pdf')}>
              {busy === 'm-pdf' ? 'กำลังสร้าง...' : 'PDF'}
            </Button>
            <Button icon="download" disabled={!!busy} onClick={() => monthly('xlsx')}>
              {busy === 'm-xlsx' ? 'กำลังสร้าง...' : 'Excel'}
            </Button>
          </div>
        </div>

        <div className="report-card">
          <h2>ประวัติบำรุงรักษาของอุปกรณ์</h2>
          <p>ประวัติการตรวจ / บำรุงรักษา (Request) และประวัติการซ่อม (Work Order) ของอุปกรณ์ในช่วงวันที่</p>
          <div className="form-row">
            <label>
              อุปกรณ์
              <DeviceSelect devices={devices} value={deviceId} onChange={setDeviceId} />
            </label>
            <label>
              ตั้งแต่
              <input className="in" type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
            </label>
            <label>
              ถึง
              <input className="in" type="date" value={to} onChange={(e) => setTo(e.target.value)} />
            </label>
            <Button variant="primary" icon="download" disabled={!!busy} onClick={() => equipment('pdf')}>
              {busy === 'e-pdf' ? 'กำลังสร้าง...' : 'PDF'}
            </Button>
            <Button icon="download" disabled={!!busy} onClick={() => equipment('xlsx')}>
              {busy === 'e-xlsx' ? 'กำลังสร้าง...' : 'Excel'}
            </Button>
          </div>
        </div>

        <StoredReportCard />
      </div>
    </div>
  )
}
