/** Keycloak / OpenID Connect */
export const oidcConfig = {
  issuerUrl: process.env.OIDC_ISSUER_URL ?? '',
  clientId: process.env.OIDC_CLIENT_ID ?? '',
  audience: process.env.OIDC_AUDIENCE ?? '',
};
