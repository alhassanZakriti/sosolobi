import createMiddleware from 'next-intl/middleware'
import { locales, defaultLocale } from './i18n'

export default createMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'always'
})

export const config = {
  matcher: [
    // Match all pathnames except for:
    // - API routes
    // - _next (Next.js internals)
    // - _vercel (Vercel internals)
    // - Files with extensions (e.g. favicon.ico, image.png)
    '/((?!api|_next|_vercel|.*\\..*).*)'
  ]
}
