/** ตัวเลือก Service ของแต่ละอุปกรณ์ (ชุดเดียวกับ frontend/src/mocks/seed.ts) */
export function serviceOptions(id: string): string[] {
  if (id.startsWith('ups'))
    return [
      'Preventive Maintenance (PM)',
      'Load test & measurement',
      'Annual inspection',
    ];
  if (id.startsWith('battery'))
    return [
      'Battery inspection',
      'Battery discharge test',
      'Preventive Maintenance (PM)',
    ];
  if (id === 'chiller-1' || id === 'chiller-2')
    return ['Chiller PM', 'Refrigerant & pressure check', 'Tube cleaning'];
  if (id === 'chiller-3' || id === 'chiller-4')
    return [
      'Pump & VSD inspection',
      'Vibration check',
      'Preventive Maintenance (PM)',
    ];
  if (id === 'chiller-5')
    return ['Cooling tower inspection', 'Fan & VSD check', 'Basin cleaning'];
  if (id.startsWith('chiller'))
    return [
      'FCU cleaning',
      'Filter replacement',
      'Preventive Maintenance (PM)',
    ];
  if (id === 'elec-1')
    return ['MDB inspection', 'Earth resistance measurement', 'Thermal scan'];
  if (id === 'elec-2')
    return ['HV line inspection', 'Grounding inspection', 'Annual inspection'];
  return ['Transformer inspection', 'Oil & bushing check', 'Annual inspection'];
}
