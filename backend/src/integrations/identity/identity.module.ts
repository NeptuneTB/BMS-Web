import { Global, Module } from '@nestjs/common';
import { KeycloakService } from './keycloak.service.js';

@Global()
@Module({
  providers: [KeycloakService],
  exports: [KeycloakService],
})
export class IdentityModule {}
