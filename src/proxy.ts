import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const LANG_COOKIE = 'payload-lng'
const DEFAULT_LANG = 'id'

/**
 * Forces Bahasa Indonesia as the default language for the admin panel on a visitor's first visit.
 *
 * Payload normally checks `Accept-Language` before `fallbackLanguage`, so browsers set to English
 * would see the English admin even though `fallbackLanguage` is `'id'`. Setting the cookie here
 * only when it is missing gives every new browser Indonesian while still letting any admin switch
 * to English per account in the language menu.
 */
export function proxy(request: NextRequest) {
  if (request.cookies.has(LANG_COOKIE)) {
    return NextResponse.next()
  }

  const requestHeaders = new Headers(request.headers)
  const existingCookie = requestHeaders.get('cookie')
  requestHeaders.set(
    'cookie',
    existingCookie ? `${existingCookie}; ${LANG_COOKIE}=${DEFAULT_LANG}` : `${LANG_COOKIE}=${DEFAULT_LANG}`,
  )

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  })
  response.cookies.set({
    name: LANG_COOKIE,
    value: DEFAULT_LANG,
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
  })

  return response
}

export const config = {
  matcher: ['/admin', '/admin/:path*'],
}
