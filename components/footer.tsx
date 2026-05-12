'use client'

import Link from 'next/link'
import { useTranslations, useLocale } from 'next-intl'

export function Footer() {
  const t = useTranslations('footer')
  const tNav = useTranslations('nav')
  const locale = useLocale()

  return (
    <footer className="bg-dark text-light py-12 mt-20">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-cairo font-bold mb-4">
              <span className="text-primary">Soso</span>
              <span>Lobi</span>
            </h3>
            <p className="text-gray-400 text-sm">
              {t('tagline')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">{t('quick_links')}</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href={`/${locale}`} className="hover:text-primary transition-colors">
                  {tNav('home')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/menu`} className="hover:text-primary transition-colors">
                  {tNav('menu')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/cart`} className="hover:text-primary transition-colors">
                  {tNav('cart')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">{t('contact')}</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>{t('address')}</li>
              <li>{t('phone')}: +297 xxx xxxx</li>
              <li>{t('email')}: info@sosolobi.com</li>
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h4 className="font-semibold mb-4">{t('follow_us')}</h4>
            <p className="text-sm text-gray-400">
              Instagram: @sosolobi<br />
              Facebook: SosoLobi
            </p>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} {t('brand_name')}. {t('rights')}</p>
        </div>
      </div>
    </footer>
  )
}
