/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตัวทำงานหลักของ "คิวงานเบื้องหลัง (Outbox)" — เก็บกฎและขั้นตอนทางธุรกิจ (เช่น
 *   ตรวจเงื่อนไขก่อนบันทึก) แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ยังเป็น TODO
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/outbox/outbox.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Injectable } from '@nestjs/common';

/** Outbox Pattern: เขียน event ใน transaction เดียวกับข้อมูลธุรกิจ */
@Injectable()
export class OutboxService {
  /** เขียน outbox_events ใน transaction เดียวกัน */
  async enqueue(tx: unknown, type: string, payload: unknown, idempotencyKey: string) {
    // TODO
  }

  /** ดึง event ที่ยังไม่ส่ง (lock กันซ้ำ) */
  async fetchPending(limit: number) {
    // TODO
  }

  /** ทำเครื่องหมายว่าส่งเข้าคิวแล้ว */
  async markDispatched(eventId: string) {
    // TODO
  }

  /** บันทึกความล้มเหลว + เพิ่ม retry count */
  async markFailed(eventId: string, error: string) {
    // TODO
  }
}
