# `frontend/src/components/ui/Button.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/ui/`](README.md) · ไฟล์จริง: [`frontend/src/components/ui/Button.tsx`](../../../../../../frontend/src/components/ui/Button.tsx) · 24 บรรทัด

## ไฟล์นี้ทำอะไร

ปุ่มมาตรฐาน: ไอคอน + ข้อความ หลายสี

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/components/ui/Icon.tsx`](Icon.tsx.md) — `Icon`, `IconName`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/calendar/DayPopup.tsx`](../calendar/DayPopup.tsx.md)
- [`frontend/src/components/detail/AttachmentsSection.tsx`](../detail/AttachmentsSection.tsx.md)
- [`frontend/src/components/detail/DetailHeader.tsx`](../detail/DetailHeader.tsx.md)
- [`frontend/src/components/detail/DetailPanel.tsx`](../detail/DetailPanel.tsx.md)
- [`frontend/src/components/detail/DuplicateDialog.tsx`](../detail/DuplicateDialog.tsx.md)
- [`frontend/src/components/detail/ScheduleChangeDialog.tsx`](../detail/ScheduleChangeDialog.tsx.md)
- [`frontend/src/components/detail/SectionHeader.tsx`](../detail/SectionHeader.tsx.md)
- [`frontend/src/components/detail/report/DocCard.tsx`](../detail/report/DocCard.tsx.md)
- [`frontend/src/components/detail/report/ImageViewer.tsx`](../detail/report/ImageViewer.tsx.md)
- [`frontend/src/components/ui/ConfirmDialog.tsx`](ConfirmDialog.tsx.md)
- [`frontend/src/components/ui/SignaturePad.tsx`](SignaturePad.tsx.md)
- [`frontend/src/pages/home/index.tsx`](../../pages/home/index.tsx.md)
- [`frontend/src/pages/login/index.tsx`](../../pages/login/index.tsx.md)
- [`frontend/src/pages/manage/AccountForm.tsx`](../../pages/manage/AccountForm.tsx.md)
- [`frontend/src/pages/manage/ManageAccountsPage.tsx`](../../pages/manage/ManageAccountsPage.tsx.md)
- [`frontend/src/pages/manage/ManagePanel.tsx`](../../pages/manage/ManagePanel.tsx.md)
- [`frontend/src/pages/my-account/ChangePasswordForm.tsx`](../../pages/my-account/ChangePasswordForm.tsx.md)
- [`frontend/src/pages/my-account/EditProfileForm.tsx`](../../pages/my-account/EditProfileForm.tsx.md)
- [`frontend/src/pages/my-account/index.tsx`](../../pages/my-account/index.tsx.md)
- [`frontend/src/pages/my-request/AddRequestForm.tsx`](../../pages/my-request/AddRequestForm.tsx.md)
- [`frontend/src/pages/my-request/index.tsx`](../../pages/my-request/index.tsx.md)
- [`frontend/src/pages/reports/index.tsx`](../../pages/reports/index.tsx.md)
- [`frontend/src/pages/schedule-changes/index.tsx`](../../pages/schedule-changes/index.tsx.md)
- [`frontend/src/pages/settings/NotificationRules.tsx`](../../pages/settings/NotificationRules.tsx.md)
- [`frontend/src/pages/settings/RolesPermissions.tsx`](../../pages/settings/RolesPermissions.tsx.md)
- [`frontend/src/pages/work-orders/WorkOrderDetail.tsx`](../../pages/work-orders/WorkOrderDetail.tsx.md)
- [`frontend/src/pages/work-orders/WorkOrderForm.tsx`](../../pages/work-orders/WorkOrderForm.tsx.md)
- [`frontend/src/pages/work-orders/index.tsx`](../../pages/work-orders/index.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `Button`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 16](../../../../../../frontend/src/components/ui/Button.tsx#L16)

```tsx
export default function Button({ children, variant = '', icon, iconSize = 18, type = 'button', disabled, title, className = '', onClick }: ButtonProps)
```

ปุ่มมาตรฐาน: icon + ข้อความ
