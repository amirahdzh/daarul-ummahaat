/**
 * Foundation logo and emblem used across the admin panel (login screen, forgot-password screen,
 * and header navigation) in place of Payload's default mark. Registered in payload.config.ts
 * under `admin.components.graphics`.
 */

export function AdminLogo() {
  return (
    <span className="du-admin-logo">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/logo-emerald.png"
        alt="Yayasan Daarul Ummahaat"
        width={120}
        height={121}
        className="du-brand-img du-brand-img--light"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/logo-light.png"
        alt="Yayasan Daarul Ummahaat"
        width={120}
        height={121}
        className="du-brand-img du-brand-img--dark"
      />
    </span>
  )
}

export function AdminIcon() {
  return (
    <span className="du-admin-icon">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/emblem-emerald.png"
        alt="Daarul Ummahaat"
        width={28}
        height={25}
        className="du-brand-img du-brand-img--light"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/emblem-light.png"
        alt="Daarul Ummahaat"
        width={28}
        height={25}
        className="du-brand-img du-brand-img--dark"
      />
    </span>
  )
}
