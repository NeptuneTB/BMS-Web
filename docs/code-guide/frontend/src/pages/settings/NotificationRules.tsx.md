# `frontend/src/pages/settings/NotificationRules.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/settings/`](README.md) · ไฟล์จริง: [`frontend/src/pages/settings/NotificationRules.tsx`](../../../../../../frontend/src/pages/settings/NotificationRules.tsx) · 109 บรรทัด

## ไฟล์นี้ทำอะไร

Settings > กฎแจ้งเตือน: เปิด/ปิดแต่ละชนิด เลือกบทบาทผู้รับ และจำนวนวันล่วงหน้า

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/api/query-keys.ts`](../../api/query-keys.ts.md) — `queryKeys`
- [`frontend/src/api/settings.api.ts`](../../api/settings.api.ts.md) — `getNotificationRules`, `updateNotificationRule`
- [`frontend/src/components/ui/Button.tsx`](../../components/ui/Button.tsx.md) — `Button`
- [`frontend/src/constants/manage.ts`](../../constants/manage.ts.md) — `ROLE_NAME`
- [`frontend/src/hooks/useToast.ts`](../../hooks/useToast.ts.md) — `toast`
- [`frontend/src/types/notification.ts`](../../types/notification.ts.md) — `NotificationRule`
- [`frontend/src/types/user.ts`](../../types/user.ts.md) — `Role`

**ใช้ไลบรารีภายนอก:** `react`, `@tanstack/react-query`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/pages/settings/index.tsx`](index.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `RuleRow`

Component (หน้าจอ / ชิ้นส่วน) · [บรรทัด 14](../../../../../../frontend/src/pages/settings/NotificationRules.tsx#L14)

```tsx
function RuleRow({ rule, onSaved }: { rule: NotificationRule; onSaved: () => void })
```

กฎแจ้งเตือน 1 แถว (แก้แล้วกดบันทึก)

#### `RuleRow › save`

ฟังก์ชันย่อย · [บรรทัด 24](../../../../../../frontend/src/pages/settings/NotificationRules.tsx#L24)

```tsx
async function save()
```

### `NotificationRules`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 82](../../../../../../frontend/src/pages/settings/NotificationRules.tsx#L82)

```tsx
export default function NotificationRules()
```

Settings > กฎแจ้งเตือน (กระดิ่งบนเว็บเท่านั้น)
