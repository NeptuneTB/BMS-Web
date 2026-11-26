/**
 * โหลด API จำลอง (src/mocks) — ใช้เฉพาะตอน VITE_USE_MOCK=true
 * build ด้วย VITE_USE_MOCK=false ค่านี้เป็นค่าคงที่ตอน build → ตัดโค้ดข้อมูลจำลอง (รวมบัญชีทดสอบ) ออกจากไฟล์ที่ deploy ทั้งหมด
 */
export const mock = () =>
  import.meta.env.VITE_USE_MOCK === 'false'
    ? Promise.reject(new Error('ปิดข้อมูลจำลองแล้ว (VITE_USE_MOCK=false)'))
    : import('../mocks/handlers')

/** ฟีเจอร์ที่ไม่มีในข้อมูลจำลอง (Work Order / Dashboard / รายงาน / คำขอเลื่อน-ข้ามรอบ / Settings) */
export const realBackendOnly = <T>(): Promise<T> =>
  Promise.reject(new Error('ฟีเจอร์นี้ใช้ได้เมื่อต่อ backend จริง (ตั้ง VITE_USE_MOCK=false)'))
