import { Injectable } from '@nestjs/common';

/** เชื่อม Keycloak (OIDC): ตรวจ access token / ดึงข้อมูลผู้ใช้ */
@Injectable()
export class KeycloakService {
  /** ตรวจ JWT ด้วย JWKS ของ realm */
  async verifyAccessToken(token: string) {
    // TODO
  }

  /** โหลด JWKS (cache) */
  async getJwks() {
    // TODO
  }

  /** แปลง claims เป็น user + roles */
  mapClaimsToUser(claims: unknown) {
    // TODO
  }

  /** สร้าง/อัปเดต local user profile จาก Keycloak subject */
  async syncLocalProfile(claims: unknown) {
    // TODO
  }
}
