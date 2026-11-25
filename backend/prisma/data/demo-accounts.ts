/**
 * บัญชีทดสอบสำหรับเครื่องพัฒนาเท่านั้น (ชุดเดียวกับ frontend/src/mocks/seed.ts)
 * ใส่ลงฐานข้อมูลเมื่อรัน seed ด้วย SEED_DEMO_USERS=true — ห้ามใช้บนเครื่องจริง (รหัสผ่านเดาง่าย และเว็บเปิดสู่ Internet)
 */
export const DEMO_ACCOUNTS = [
  { username: 'admin1', password: 'admin1234', role: 'SUPER_ADMIN', firstName: 'ธนากร', lastName: 'วงศ์สวัสดิ์', empId: 'ADM-001', jobTitle: 'ผู้จัดการระบบอาคาร', company: 'Central Area Dispatching Center' },
  { username: 'admin2', password: 'admin1234', role: 'ADMIN', firstName: 'ปวีณา', lastName: 'จันทร์เพ็ญ', empId: 'ADM-002', jobTitle: 'วิศวกรควบคุมระบบ', company: 'Central Area Dispatching Center' },
  { username: 'admin3', password: 'admin1234', role: 'ADMIN', firstName: 'สมศักดิ์', lastName: 'บุญมี', empId: 'ADM-003', jobTitle: 'เจ้าหน้าที่ควบคุมระบบ', company: 'Central Area Dispatching Center' },
  { username: 'tech1', password: 'tech1234', role: 'TECHNICIAN', firstName: 'สมชาย', lastName: 'ใจดี', empId: 'TEC-001', jobTitle: 'วิศวกรบริการ (UPS/Battery)', company: 'ABC Power Service Co., Ltd.' },
  { username: 'tech2', password: 'tech1234', role: 'TECHNICIAN', firstName: 'อนุชา', lastName: 'มั่นคง', empId: 'TEC-002', jobTitle: 'ช่างเทคนิคระบบปรับอากาศ', company: 'Thai Cooling Engineering Co., Ltd.' },
  { username: 'tech3', password: 'tech1234', role: 'TECHNICIAN', firstName: 'วีระพงษ์', lastName: 'แสงทอง', empId: 'TEC-003', jobTitle: 'วิศวกรไฟฟ้ากำลัง', company: 'Siam Electric Solutions Co., Ltd.' },
  { username: 'tech4', password: 'tech1234', role: 'TECHNICIAN', firstName: 'กนกวรรณ', lastName: 'ศรีสุข', empId: 'TEC-004', jobTitle: 'ช่างเทคนิคอาวุโส', company: 'ABC Power Service Co., Ltd.' },
  { username: 'user1', password: 'user1234', role: 'VIEWER', firstName: 'มานะ', lastName: 'ตั้งใจ', empId: 'USR-001', jobTitle: 'เจ้าหน้าที่อาคาร', company: 'Central Area Dispatching Center' },
  { username: 'user2', password: 'user1234', role: 'VIEWER', firstName: 'สุดา', lastName: 'รักงาน', empId: 'USR-002', jobTitle: 'หัวหน้าฝ่ายอาคารสถานที่', company: 'Central Area Dispatching Center' },
  { username: 'user3', password: 'user1234', role: 'VIEWER', firstName: 'ประเสริฐ', lastName: 'พัฒนา', empId: 'USR-003', jobTitle: 'เจ้าหน้าที่ธุรการ', company: 'Central Area Dispatching Center' },
  { username: 'user4', password: 'user1234', role: 'VIEWER', firstName: 'นภัสสร', lastName: 'แก้วมณี', empId: 'USR-004', jobTitle: 'เจ้าหน้าที่ความปลอดภัย', company: 'Central Area Dispatching Center' },
] as const;
