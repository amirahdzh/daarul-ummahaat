import Link from 'next/link'
import type { ServerProps } from 'payload'

/**
 * Custom heading and footer around Payload's login form so the sign-in screen clearly belongs to
 * Yayasan Daarul Ummahaat instead of looking like a generic CMS template.
 * Registered in payload.config.ts under `admin.components.beforeLogin` / `afterLogin`.
 */

const STRINGS = {
  id: {
    eyebrow: 'Yayasan Daarul Ummahaat',
    title: 'Masuk ke Panel Admin',
    subtitle: 'Kelola program, acara, galeri, informasi donasi, dan profil yayasan.',
    back: '← Kembali ke website',
    note: 'Khusus pengurus yang terdaftar.',
  },
  en: {
    eyebrow: 'Yayasan Daarul Ummahaat',
    title: 'Sign in to Admin Panel',
    subtitle: 'Manage programs, events, gallery, donation details, and foundation profile.',
    back: '← Back to website',
    note: 'For authorised foundation administrators only.',
  },
}

export function LoginIntro({ i18n }: ServerProps) {
  const text = i18n?.language === 'en' ? STRINGS.en : STRINGS.id
  return (
    <header className="du-login-intro">
      <p className="du-login-intro__eyebrow">{text.eyebrow}</p>
      <h1 className="du-login-intro__title">{text.title}</h1>
      <p className="du-login-intro__subtitle">{text.subtitle}</p>
    </header>
  )
}

export function LoginFooter({ i18n }: ServerProps) {
  const text = i18n?.language === 'en' ? STRINGS.en : STRINGS.id
  return (
    <footer className="du-login-footer">
      <p className="du-login-footer__note">{text.note}</p>
      <Link className="du-login-footer__link" href="/">
        {text.back}
      </Link>
    </footer>
  )
}
