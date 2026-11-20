/** บทบาทผู้ใช้ */
export enum Role {
  Admin = 'admin', // Admin (มีระดับ 1 / 2)
  Tech = 'tech', // ช่าง: กรอก/แก้ไขข้อมูลได้
  User = 'user', // ผู้ใช้ทั่วไป: ดูอย่างเดียว + My Request
}

/** ระดับ Admin: 1 = จัดการบัญชี Admin คนอื่นได้, 2 = จัดการได้แค่ช่าง/ผู้ใช้ */
export enum AdminLevel {
  L1 = 1,
  L2 = 2,
}
