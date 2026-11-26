# ส่ง IP จริงของผู้ใช้ให้ API (TRUST_PROXY_HOPS=1)
proxy_set_header Host $host;
proxy_set_header X-Real-IP $remote_addr;
proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
proxy_set_header X-Forwarded-Proto $scheme;
proxy_read_timeout 60s;
# security headers มาจาก server block ของ Nginx แล้ว — ไม่ส่งซ้ำจาก API
proxy_hide_header X-Frame-Options;
proxy_hide_header X-Content-Type-Options;
proxy_hide_header Referrer-Policy;
