'use client'

import Link from 'next/link'
import { useTranslations, useLocale } from 'next-intl'
import { Phone, MapPin, Clock, Heart } from 'lucide-react'
import logo from "@/public/logo-mixed.png"

export function Footer() {
  const t = useTranslations('footer')
  const tNav = useTranslations('nav')
  const locale = useLocale()

  return (
    <footer className="bg-dark text-light py-16">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link href='/' className='flex flex-col gap-2 items-center '>
              <img src={logo.src} alt="SosoLobi Logo" width={60} height={60} className="inline-block mr-2 object-contain" />
              <h3 className="text-3xl font-cairo font-bold mb-4">
                <span className="text-primary">Soso</span>
                <span>Lobi</span>
              </h3>
              <p className="text-gray-300 text-sm mb-4 flex items-center gap-2">
                only <Heart className="w-4 text-primary fill-primary inline" /> for food
              </p>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Cuisine surinamaise authentique faite avec amour et tradition
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              {t('contact')}
            </h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="leading-relaxed">
                Tanger City Mall<br />
                Étage 2 - Mag. 2.10<br />
                90000 Tanger, Maroc
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                <a href="tel:+212665918441" className="hover:text-primary transition-colors">
                  +212 6 65 91 84 41
                </a>
              </li>
              <li className="flex items-center gap-2">
                <a 
                  href="https://wa.me/212665918441" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-green-400 hover:text-green-300 transition-colors font-semibold"
                >
                  📱 WhatsApp
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              Horaires
            </h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <span className="text-primary font-semibold">Lun–Jeu</span><br />
                12h00 – 23h30
              </li>
              <li>
                <span className="text-primary font-semibold">Ven–Sam</span><br />
                12h00 – 00h00
              </li>
              <li>
                <span className="text-primary font-semibold">Dim</span><br />
                12h00 – 23h30
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">{t('quick_links')}</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>
                <Link href={`/${locale}`} className="hover:text-primary transition-colors flex items-center gap-2">
                  <span className="text-primary">→</span> {tNav('home')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/menu`} className="hover:text-primary transition-colors flex items-center gap-2">
                  <span className="text-primary">→</span> {tNav('menu')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/about`} className="hover:text-primary transition-colors flex items-center gap-2">
                  <span className="text-primary">→</span> {tNav('about')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/contact`} className="hover:text-primary transition-colors flex items-center gap-2">
                  <span className="text-primary">→</span> {tNav('contact')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/cart`} className="hover:text-primary transition-colors flex items-center gap-2">
                  <span className="text-primary">→</span> {tNav('cart')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/login`} className="hover:text-primary transition-colors flex items-center gap-2">
                  <span className="text-primary">→</span> {tNav('manager_login')}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} <span className="text-primary font-semibold">SosoLobi</span> — Tous droits réservés
          </p>
          <p className="text-xs text-gray-500 mt-2">
            Cuisine Surinamaise Authentique
          </p>
        </div>
      </div>
    </footer>
  )
}
