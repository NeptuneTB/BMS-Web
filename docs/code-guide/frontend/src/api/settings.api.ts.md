# `frontend/src/api/settings.api.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/api/`](README.md) · ไฟล์จริง: [`frontend/src/api/settings.api.ts`](../../../../../frontend/src/api/settings.api.ts)

## ไฟล์นี้ทำอะไร

ฟังก์ชันเรื่องค่าตั้งระบบและบทบาท/สิทธิ์ — ยังไม่ได้ทำ

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1–4**

```ts
/** ค่าตั้งระบบ */
export function getSettings() {
  // TODO
}
```

getSettings — อ่านค่าตั้งระบบ

**บรรทัด 6–9**

```ts
/** แก้ค่าตั้ง */
export function updateSetting(key: string, value: unknown) {
  // TODO
}
```

updateSetting — แก้ค่าตั้ง 1 ค่า

**บรรทัด 11–14**

```ts
/** กฎแจ้งเตือน */
export function getNotificationRules() {
  // TODO
}
```

getNotificationRules — กฎการแจ้งเตือน (แจ้งล่วงหน้ากี่วัน)

**บรรทัด 16–19**

```ts
/** Role */
export function listRoles() {
  // TODO
}
```

listRoles — รายการบทบาท

**บรรทัด 21–24**

```ts
/** กำหนด permission */
export function setRolePermissions(roleId: string, permissions: string[]) {
  // TODO
}
```

setRolePermissions — กำหนดสิทธิ์ของบทบาท
