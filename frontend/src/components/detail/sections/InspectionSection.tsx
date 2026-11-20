type InspectionSectionProps = {
  form: import('../../../types/device').InspectionField[]
  value: Record<string, unknown>
  onSave: (v: Record<string, unknown>) => void
}

/** ส่วน Inspection Details (ฟอร์มไฟฟ้า trafo / mdb / hv) */
export default function InspectionSection(_props: InspectionSectionProps) {
  return null
}
