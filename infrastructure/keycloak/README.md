# Keycloak

- วาง realm export (`BUILDING-realm.json`) ไว้ใน `realm/` เพื่อ import ตอน dev
- Client `building-maintenance-web`: public client, Authorization Code + PKCE
- Client `building-maintenance-api`: bearer-only / audience ของ API
- TODO: กำหนด roles และ mapping กับ Permission Matrix
