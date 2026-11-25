/**
 * โหลด API จำลอง (src/mocks) — ใช้เฉพาะตอน VITE_USE_MOCK=true
 * build ด้วย VITE_USE_MOCK=false ค่านี้เป็นค่าคงที่ตอน build → ตัดโค้ดข้อมูลจำลอง (รวมบัญชีทดสอบ) ออกจากไฟล์ที่ deploy ทั้งหมด
 */
export const mock = () =>
  import.meta.env.VITE_USE_MOCK === 'false'
    ? Promise.reject(new Error('ปิดข้อมูลจำลองแล้ว (VITE_USE_MOCK=false)'))
    : import('../mocks/handlers')
