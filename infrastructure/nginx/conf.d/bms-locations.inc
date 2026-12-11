# เส้นทางของเว็บ (ใช้ร่วมกันทั้งสอง server ใน bms.conf.template)
root /usr/share/nginx/html;

# หน้าเว็บ (SPA): ทุก path ที่ไม่ใช่ไฟล์ -> index.html
location / {
  try_files $uri /index.html;
  # index.html ห้ามถูกแคชค้าง (ไม่งั้นหลัง deploy เบราว์เซอร์ยังโหลด bundle เก่า) — ไฟล์ใน /assets มีแฮชในชื่อจึงแคชได้นาน
  # ใช้ expires -1 (ส่ง Cache-Control: no-cache) แทน add_header เพราะ add_header ใน location จะล้าง security headers / HSTS ที่ตั้งไว้ระดับ server
  expires -1;
}
location /assets/ {
  expires 30d;
  # add_header ใน location ล้าง header ระดับ server จึงต้อง include security headers ซ้ำที่นี่
  add_header Cache-Control "public, immutable" always;
  include /etc/nginx/conf.d/security-headers.inc;
}

# ล็อกอิน: จำกัดความถี่เข้มกว่าปกติ
location = /api/v1/auth/login {
  limit_req zone=login burst=5 nodelay;
  proxy_pass http://api:3000;
  include /etc/nginx/conf.d/proxy-headers.inc;
}

location /api/ {
  limit_req zone=api burst=40 nodelay;
  proxy_pass http://api:3000;
  include /etc/nginx/conf.d/proxy-headers.inc;
}
