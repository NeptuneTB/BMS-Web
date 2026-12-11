# security headers และขนาดอัปโหลด (ใช้ร่วมกันทั้งทางเข้า HTTP ในแลน และทางเข้าของ Cloudflare Tunnel)
# HSTS: $hsts ตั้งต่อ server ใน bms.conf.template (ค่าว่าง = ไม่ส่ง header)
add_header Strict-Transport-Security $hsts always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-Frame-Options "SAMEORIGIN" always; # เปิด PDF ในกรอบของหน้าเว็บเราเองได้
add_header Referrer-Policy "same-origin" always;
add_header Content-Security-Policy "default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; script-src 'self'; connect-src 'self'; frame-ancestors 'self'; base-uri 'self'; form-action 'self'" always;

# ไฟล์แนบใหญ่สุด = MAX_UPLOAD_MB (20) + เผื่อ
client_max_body_size 25m;
