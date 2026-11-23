# `frontend/src/api/settings.api.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/api/settings.api.ts`](../../../../../../frontend/src/api/settings.api.ts) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

ฟังก์ชันเรื่องค่าตั้งระบบและบทบาท/สิทธิ์ — ยังไม่ได้ทำ

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10–13**

```ts
/** ค่าตั้งระบบ */
export function getSettings() {
  // TODO
}
```

getSettings — อ่านค่าตั้งระบบ

**บรรทัด 15–18**

```ts
/** แก้ค่าตั้ง */
export function updateSetting(key: string, value: unknown) {
  // TODO
}
```

updateSetting — แก้ค่าตั้ง 1 ค่า

**บรรทัด 20–23**

```ts
/** กฎแจ้งเตือน */
export function getNotificationRules() {
  // TODO
}
```

getNotificationRules — กฎการแจ้งเตือน (แจ้งล่วงหน้ากี่วัน)

**บรรทัด 25–28**

```ts
/** Role */
export function listRoles() {
  // TODO
}
```

listRoles — รายการบทบาท

**บรรทัด 30–33**

```ts
/** กำหนด permission */
export function setRolePermissions(roleId: string, permissions: string[]) {
  // TODO
}
```

setRolePermissions — กำหนดสิทธิ์ของบทบาท
