# `backend/src/integrations/file-storage/`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์แม่](../README.md)

ที่เก็บไฟล์แนบ: เขียน / อ่าน / ลบไฟล์บน NAS ที่ต่อกับ Server (โมดูลอื่นเรียกผ่าน interface กลาง ไม่ผูกกับ NAS โดยตรง)

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`file-storage.interface.ts`](file-storage.interface.ts.md) | ข้อตกลงกลางของที่เก็บไฟล์ (เขียน / อ่าน / ลบ / มีไฟล์ไหม) — โมดูลอื่นเรียกผ่านตัวนี้ เปลี่ยนที่เก็บได้โดยไม่ต้องแก้โมดูลอื่น |
| [`file-storage.module.ts`](file-storage.module.ts.md) | โมดูลที่เก็บไฟล์: เลือกใช้ NAS (NfsStorageService) แล้วให้โมดูลอื่นใช้ผ่าน FILE_STORAGE |
| [`nfs-storage.service.ts`](nfs-storage.service.ts.md) | เขียน / อ่าน / ลบไฟล์ในโฟลเดอร์ NAS ที่ต่อเข้า Server (กัน path หลุดออกนอกโฟลเดอร์ และเขียนผ่านไฟล์ชั่วคราวก่อนเปลี่ยนชื่อ) |
| [`storage-key.util.ts`](storage-key.util.ts.md) | ตั้งชื่อไฟล์บน NAS ฝั่ง server (ไม่ใช้ชื่อไฟล์ของผู้ใช้เป็น path) และคำนวณ checksum SHA-256 |
