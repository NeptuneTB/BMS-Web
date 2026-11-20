import type { DeviceCategory } from '../types/device'

/** หมวดอุปกรณ์ในเมนูซ้าย */
export const CATEGORIES: { key: DeviceCategory; label: string }[] = [
  { key: 'ups', label: 'UPS' },
  { key: 'battery', label: 'Battery' },
  { key: 'chiller', label: 'Chiller' },
  { key: 'electrical', label: 'Electrical System' },
]
