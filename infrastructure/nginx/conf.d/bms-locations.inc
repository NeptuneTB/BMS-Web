# เส้นทางของเว็บ (ใช้ร่วมกันทั้งสอง server ใน bms.conf.template)
root /usr/share/nginx/html;

# หน้าเว็บ (SPA): ทุก path ที่ไม่ใช่ไฟล์ -> index.html
location / {
  try_files $uri /index.html;
}
location /assets/ {
  expires 30d;
  add_header Cache-Control "public, immutable";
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
