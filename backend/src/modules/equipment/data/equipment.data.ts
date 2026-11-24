import { DeviceCategory, FormType } from '../../../common/enums/device-category.enum.ts';
import type { Equipment } from '../entities/equipment.entity.ts';

/**
 * รายการอุปกรณ์ทั้งหมด: UPS (2) / Battery (4) / Chiller (7) / Electrical (4)
 * ล็อกไว้ตายตัว (รหัส / ชื่อ / หมวด) — แก้ได้แค่ model / sn / location
 * ข้อมูลชุดเดียวกับ frontend/src/mocks/seed.ts (DEVICES ใน mockup) — ใช้เป็นข้อมูลตั้งต้นตอนใส่ลงฐานข้อมูล (prisma/seed.ts)
 */
export const DEVICES: Equipment[] = [
  // ---- UPS ----
  { id: 'ups-1', cat: DeviceCategory.Ups, name: 'UPS 1', form: FormType.Std, hasDetail: true, model: 'Eaton 93PM-100', sn: 'EA93-2201-0457', location: 'ห้อง UPS ชั้น 1' },
  { id: 'ups-2', cat: DeviceCategory.Ups, name: 'UPS 2', form: FormType.Std, hasDetail: true, model: 'Eaton 93PM-100', sn: 'EA93-2201-0458', location: 'ห้อง UPS ชั้น 1' },

  // ---- Battery ----
  { id: 'battery-1', cat: DeviceCategory.Battery, name: 'Battery 1', form: FormType.Std, hasDetail: true, model: 'GS Battery SW1000 (12V 100Ah x 32)', sn: 'BT-A-23-0101', location: 'ห้องแบตเตอรี่ ชั้น 1' },
  { id: 'battery-2', cat: DeviceCategory.Battery, name: 'Battery 2', form: FormType.Std, hasDetail: true, model: 'GS Battery SW1000 (12V 100Ah x 32)', sn: 'BT-A-23-0102', location: 'ห้องแบตเตอรี่ ชั้น 1' },
  { id: 'battery-3', cat: DeviceCategory.Battery, name: 'Battery 3', form: FormType.Std, hasDetail: true, model: 'Yuasa REC36-12 (12V 36Ah x 40)', sn: 'BT-B-23-0203', location: 'ห้องแบตเตอรี่ ชั้น 1' },
  { id: 'battery-4', cat: DeviceCategory.Battery, name: 'Battery 4', form: FormType.Std, hasDetail: true, model: 'Yuasa REC36-12 (12V 36Ah x 40)', sn: 'BT-B-23-0204', location: 'ห้องแบตเตอรี่ ชั้น 1' },

  // ---- Chiller ----
  { id: 'chiller-1', cat: DeviceCategory.Chiller, name: 'Chiller No.1', form: FormType.Std, hasDetail: true, model: 'Carrier 30XA-252', sn: 'CR30-19-004521', location: 'ห้อง Chiller ดาดฟ้า' },
  { id: 'chiller-2', cat: DeviceCategory.Chiller, name: 'Chiller No.2', form: FormType.Std, hasDetail: true, model: 'Carrier 30XA-252', sn: 'CR30-19-004522', location: 'ห้อง Chiller ดาดฟ้า' },
  { id: 'chiller-3', cat: DeviceCategory.Chiller, name: 'Chilled Water Pump (CHP) and VSD (18.5 kW)', form: FormType.Std, hasDetail: true, model: 'Grundfos NK 80-200 / Danfoss FC-102', sn: 'GF-CHP-20-3318', location: 'ห้องปั๊ม ชั้น 1' },
  { id: 'chiller-4', cat: DeviceCategory.Chiller, name: 'Condenser Water Pump (CDP) and VSD (15 kW)', form: FormType.Std, hasDetail: true, model: 'Grundfos NK 65-200 / ABB ACS580', sn: 'GF-CDP-20-3319', location: 'ห้องปั๊ม ชั้น 1' },
  { id: 'chiller-5', cat: DeviceCategory.Chiller, name: 'Cooling tower and VSD', form: FormType.Std, hasDetail: true, model: 'Liang Chi LBC-125 / Danfoss VLT', sn: 'LC-CT-18-0072', location: 'ดาดฟ้า (Roof)' },
  { id: 'chiller-6', cat: DeviceCategory.Chiller, name: 'Fan Coil Unit (FCU)', tag: 'FCU-01', form: FormType.Std, hasDetail: true, model: 'Daikin FWF06', sn: 'DK-FCU-0611', location: 'ห้องประชุม ชั้น 2' },
  { id: 'chiller-7', cat: DeviceCategory.Chiller, name: 'Fan Coil Unit (FCU)', tag: 'FCU-02', form: FormType.Std, hasDetail: true, model: 'Daikin FWF06', sn: 'DK-FCU-0612', location: 'ห้องควบคุม ชั้น 2' },

  // ---- Electrical (form ตรวจไฟฟ้า: mdb = แรงต่ำ, hv = แรงสูง, trafo = หม้อแปลง) ----
  { id: 'elec-1', cat: DeviceCategory.Electrical, name: 'ระบบไฟฟ้าแรงต่ำ MDB', form: FormType.Mdb, hasDetail: false, model: '', sn: '', location: 'ห้องไฟฟ้า ชั้น 1' },
  { id: 'elec-2', cat: DeviceCategory.Electrical, name: 'ระบบไฟฟ้าแรงสูง', form: FormType.Hv, hasDetail: false, model: '', sn: '', location: 'หน้าอาคาร (เสาไฟฟ้าแรงสูง)' },
  { id: 'elec-3', cat: DeviceCategory.Electrical, name: 'หม้อแปลง 1', form: FormType.Trafo, hasDetail: true, model: 'ABB Resibloc 1000 kVA 22kV/416V', sn: 'TR-ABB-0721-1', location: 'ลานหม้อแปลง ด้านหลังอาคาร' },
  { id: 'elec-4', cat: DeviceCategory.Electrical, name: 'หม้อแปลง 2', form: FormType.Trafo, hasDetail: true, model: 'ABB Resibloc 1000 kVA 22kV/416V', sn: 'TR-ABB-0721-2', location: 'ลานหม้อแปลง ด้านหลังอาคาร' },
];
