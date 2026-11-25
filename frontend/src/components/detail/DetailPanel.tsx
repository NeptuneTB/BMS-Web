import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { getEquipment, getInspectionForm, updateEquipment } from '../../api/equipment.api'
import { queryKeys } from '../../api/query-keys'
import { createRecord, getNearestRecord, getRecord, updateRecordSection } from '../../api/inspections.api'
import { useAuth } from '../../hooks/useAuth'
import { usePermission } from '../../hooks/usePermission'
import { toast } from '../../hooks/useToast'
import type { RecordSection } from '../../types/record'
import { todayStr } from '../../utils/date'
import { catLabel, devLabel, fullName } from '../../utils/labels'
import CalendarModal from '../calendar/CalendarModal'
import EmptyState from '../common/EmptyState'
import Button from '../ui/Button'
import DetailHeader from './DetailHeader'
import SlidePanel from './SlidePanel'
import InspectionSection from './sections/InspectionSection'
import PersonSection from './sections/PersonSection'
import ReportSection from './sections/ReportSection'
import RequestSection, { type RequestPatch } from './sections/RequestSection'

type DetailPanelProps = {
  deviceId: string
  /** ไม่ระบุ = เปิดรายการที่ใกล้วันนี้ที่สุดของอุปกรณ์ */
  recordId?: string
  /** เปลี่ยนรายการที่แสดง (เลือกจากปฏิทิน / Duplicate / สร้างใหม่ / ลบ) */
  onSelectRecord: (recordId: string | null) => void
  onClose: () => void
}

/** หน้ารายละเอียดอุปกรณ์: Request -> (Inspection) -> Service Person -> Customer -> Report */
export default function DetailPanel({ deviceId, recordId, onSelectRecord, onClose }: DetailPanelProps) {
  const qc = useQueryClient()
  const { user } = useAuth()
  const perm = usePermission()
  const canEdit = perm.canEdit()
  const canApprove = perm.canApprove()
  const [calendarOpen, setCalendarOpen] = useState(false)

  const { data: device, isLoading: loadingDevice } = useQuery({
    queryKey: [...queryKeys.equipment, deviceId],
    queryFn: () => getEquipment(deviceId),
  })

  /** โหลดรายการ */
  const { data: record, isLoading: loadingRecord } = useQuery({
    queryKey: [...queryKeys.records, recordId ?? `nearest:${deviceId}`],
    queryFn: () => (recordId ? getRecord(recordId) : getNearestRecord(deviceId)),
  })

  const { data: form = [] } = useQuery({
    queryKey: [...queryKeys.inspectionForms, device?.form],
    queryFn: () => getInspectionForm(device!.form),
    enabled: !!device && device.form !== 'std',
  })

  /** โหลดข้อมูลแผงใหม่ (หลังแก้ไข/อัปโหลด) */
  const reload = () => {
    qc.invalidateQueries({ queryKey: queryKeys.records })
    qc.invalidateQueries({ queryKey: queryKeys.equipment })
    qc.invalidateQueries({ queryKey: queryKeys.calendar })
    qc.invalidateQueries({ queryKey: queryKeys.notifications })
  }

  /** บันทึกส่วนที่แก้ไข */
  async function saveSection(section: RecordSection, data: unknown) {
    if (!record) return
    try {
      if (section === 'request') {
        const { device: dev, ...patch } = data as RequestPatch
        if (dev) await updateEquipment(deviceId, dev)
        await updateRecordSection(record.id, section, patch)
      } else {
        await updateRecordSection(record.id, section, data)
      }
      toast('บันทึกข้อมูลแล้ว')
      reload()
    } catch (e) {
      toast(e instanceof Error && e.message ? e.message : 'บันทึกไม่สำเร็จ', 'err')
      throw e
    }
  }

  /** สร้างรายการวันนี้ (อุปกรณ์ที่ยังไม่มีรายการ) */
  async function createToday() {
    const id = await createRecord({ deviceId, date: todayStr() })
    reload()
    if (id) onSelectRecord(id)
  }

  const r = record ?? null
  const d = device ?? null
  const loading = loadingDevice || loadingRecord

  return (
    <SlidePanel
      open
      onClose={onClose}
      head={<DetailHeader record={r} device={d} onOpenCalendar={() => setCalendarOpen(true)} onSelectRecord={onSelectRecord} onChanged={reload} />}
    >
      {d && (
        <div className="p-devname">
          {catLabel(d.cat)} · {devLabel(d)}
        </div>
      )}
      {loading ? (
        <EmptyState message="กำลังโหลด..." />
      ) : !d ? (
        <EmptyState message="ไม่พบข้อมูลอุปกรณ์" />
      ) : !r ? (
        <EmptyState message="ยังไม่มีรายการสำหรับอุปกรณ์นี้">
          {canEdit && (
            <Button variant="primary" icon="plus" onClick={createToday}>
              สร้างรายการวันนี้
            </Button>
          )}
        </EmptyState>
      ) : (
        <>
          <RequestSection
            key={`req-${r.id}`}
            record={r}
            device={d}
            canEdit={canEdit}
            canApprove={canApprove}
            canReviewSchedule={perm.canReviewSchedule()}
            onChanged={reload}
            onSave={(v) => saveSection('request', v)}
          />
          {d.form !== 'std' && (
            <InspectionSection key={`ins-${r.id}`} form={form} value={r.inspection} canEdit={canEdit} onSave={(v) => saveSection('inspection', v)} />
          )}
          <PersonSection
            key={`svc-${r.id}`}
            title="Service Person"
            value={r.servicePerson}
            canEdit={canEdit}
            defaults={user?.role === 'TECHNICIAN' ? { company: user.company, name: fullName(user) } : undefined}
            onSave={(v) => saveSection('service', v)}
          />
          <PersonSection key={`cus-${r.id}`} title="Customer" value={r.customer} canEdit={canEdit} onSave={(v) => saveSection('customer', v)} />
          <ReportSection record={r} canEdit={canEdit} onChanged={reload} />
        </>
      )}

      {d && calendarOpen && (
        <CalendarModal
          open
          onClose={() => setCalendarOpen(false)}
          title="ปฏิทินอุปกรณ์"
          label={`${catLabel(d.cat)} · ${devLabel(d)}`}
          deviceId={d.id}
          startDate={r?.date}
          onOpenRecord={(item) => onSelectRecord(item.id)}
        />
      )}
    </SlidePanel>
  )
}
