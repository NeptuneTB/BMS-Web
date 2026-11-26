# `frontend/src/hooks/useClientConfig.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/hooks/`](README.md) · ไฟล์จริง: [`frontend/src/hooks/useClientConfig.ts`](../../../../../frontend/src/hooks/useClientConfig.ts) · 14 บรรทัด

## ไฟล์นี้ทำอะไร

useClientConfig() — ค่าตั้งจาก backend (ระหว่างโหลดใช้ค่าเริ่มต้น)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/api/client-config.api.ts`](../api/client-config.api.ts.md) — `DEFAULT_CLIENT_CONFIG`, `getClientConfig`
- [`frontend/src/api/query-keys.ts`](../api/query-keys.ts.md) — `queryKeys`

**ใช้ไลบรารีภายนอก:** `@tanstack/react-query`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/AttachmentsSection.tsx`](../components/detail/AttachmentsSection.tsx.md)
- [`frontend/src/pages/manage/AccountForm.tsx`](../pages/manage/AccountForm.tsx.md)
- [`frontend/src/pages/manage/ManagePanel.tsx`](../pages/manage/ManagePanel.tsx.md)
- [`frontend/src/pages/my-account/ChangePasswordForm.tsx`](../pages/my-account/ChangePasswordForm.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `useClientConfig`

ฟังก์ชัน · export · [บรรทัด 6](../../../../../frontend/src/hooks/useClientConfig.ts#L6)

```ts
export function useClientConfig()
```

ค่าตั้งจาก backend (.env) — ระหว่างโหลด / โหลดไม่ได้ ใช้ค่าเริ่มต้น
