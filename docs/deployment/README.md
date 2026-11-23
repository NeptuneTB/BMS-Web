# Deployment (On-premise)

## การเข้าถึงระบบ (ตัดสินแล้ว)

ใช้งานเว็บได้ผ่าน **เครือข่ายภายในองค์กร หรือ VPN ขององค์กรเท่านั้น** — ไม่เปิดสู่ Internet

| เรื่อง | ข้อกำหนด |
|---|---|
| ผู้ใช้ | เข้าได้จากเครื่องใน LAN ขององค์กร หรือเชื่อมผ่าน VPN ขององค์กร |
| Internet → ระบบ | ปิดทั้งหมด: ไม่มี Public IP / Port forwarding / Public DNS |
| Firewall | รับเฉพาะ Subnet ภายในและ Subnet ของ VPN เข้า Nginx พอร์ต 443 (HTTPS) เท่านั้น |
| ชื่อเว็บ | Internal DNS เช่น `bms.<โดเมนภายใน>` |
| HTTPS | ใบรับรองจาก CA ภายในองค์กร |
| ฐานข้อมูล / Redis / Storage | อยู่ Application VLAN ผู้ใช้เข้าถึงตรงไม่ได้ |
| VPN (นอกสถานที่) | อนุญาต — ใช้ VPN ขององค์กร |
| Cloudflare R2 | พักไว้ก่อน (ยังไม่อนุมัติ) — ถ้าใช้ภายหลัง จะเปิดเฉพาะการเชื่อมต่อขาออก |

รายละเอียด: `docs/architecture/building-maintenance-system-architecture.md` หัวข้อ 12

## ยังต้องทำ

TODO: VM layout, network/VLAN, Nginx, container runtime, CI/CD
