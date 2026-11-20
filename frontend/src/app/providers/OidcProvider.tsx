type OidcProviderProps = {
  children?: React.ReactNode
}

/** Keycloak OIDC (Authorization Code + PKCE) */
export default function OidcProvider(_props: OidcProviderProps) {
  /** ไปหน้า login ของ Keycloak */
  function signIn() {
    // TODO
  }

  /** ออกจากระบบ */
  function signOut() {
    // TODO
  }

  /** ต่ออายุ token */
  function renewToken() {
    // TODO
  }

  void [signIn, signOut, renewToken]
  return null
}
