'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useSession, signOut } from 'next-auth/react'
import { ShoppingCart, Search, User, LogOut, LayoutDashboard, Menu, X } from 'lucide-react'
import { useCartStore } from '@/store/cart'
import { useState, useEffect } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { LanguageSwitcher } from './language-switcher'
import logo from "@/public/logo-nobg.png"

export function Header() {
  const { data: session } = useSession()
  const [totalItems, setTotalItems] = useState(0)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const getTotalItems = useCartStore((state) => state.getTotalItems)
  const t = useTranslations('nav')
  const locale = useLocale()

  useEffect(() => {
    setTotalItems(getTotalItems())
  }, [getTotalItems])

  useEffect(() => {
    const unsubscribe = useCartStore.subscribe((state) => {
      setTotalItems(state.getTotalItems())
    })
    return unsubscribe
  }, [])

  return (
    <header className="sticky top-0 z-50 bg-white backdrop-blur-md text-black shadow-lg border-b border-light/10 transition-all duration-300">
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex items-center space-x-2">
            <Image
              src={logo.src}
              alt="SosoLobi Logo"
              width={60}
              height={60}
              className="object-contain"
              priority
            />
          </Link>

          {/* Desktop Navigation - Client Spec: Home | Our Story | Menu | Contact & Location */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href={`/${locale}`} className="transition-all duration-200 relative group font-bold" style={{color: '#1A1A1A'}}>
              {t('home')}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-200 group-hover:w-full" style={{backgroundColor: '#E50914'}}></span>
            </Link>
            <Link href={`/${locale}/about`} className="transition-all duration-200 relative group font-bold" style={{color: '#1A1A1A'}}>
              {t('our_story')}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-200 group-hover:w-full" style={{backgroundColor: '#E50914'}}></span>
            </Link>
            <Link href={`/${locale}/menu`} className="transition-all duration-200 relative group font-bold" style={{color: '#E50914'}}>
              {t('menu')}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-200 group-hover:w-full" style={{backgroundColor: '#E50914'}}></span>
            </Link>
            <Link href={`/${locale}/contact`} className="transition-all duration-200 relative group font-bold" style={{color: '#1A1A1A'}}>
              {t('contact_location')}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-200 group-hover:w-full" style={{backgroundColor: '#E50914'}}></span>
            </Link>
            {session?.user.role === 'MANAGER' && (
              <Link
                href={`/${locale}/dashboard`}
                className="flex items-center space-x-1 hover:text-primary transition-all duration-200 relative group"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>{t('dashboard')}</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-full"></span>
              </Link>
            )}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Language Switcher */}
            <div className="hidden md:block">
              <LanguageSwitcher />
            </div>

            {/* Search */}
            <Link href={`/${locale}/menu`} className="hidden md:block">
              <Search className="w-5 h-5 hover:text-primary transition-colors cursor-pointer" />
            </Link>

            {/* Cart */}
            <Link href={`/${locale}/cart`} className="relative">
              <ShoppingCart className="w-6 h-6 hover:text-primary transition-colors" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-light text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Manager Sign Out (Only for managers) */}
            {session?.user.role === 'MANAGER' ? (
              <div className="hidden md:flex items-center space-x-3">
                <span className="text-sm">{session.user.name}</span>
                <button
                  onClick={() => signOut()}
                  className="hover:text-primary transition-colors"
                  title={t('sign_out')}
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <Link
                href={`/${locale}/login`}
                className="hidden md:flex items-center space-x-2 hover:text-primary transition-colors"
              >
                <User className="w-5 h-5" />
                <span className="text-sm">{t('manager_login')}</span>
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-700">
            <nav className="flex flex-col space-y-4">
              {/* Language Switcher Mobile */}
              <div className="py-2">
                <LanguageSwitcher />
              </div>
              
              <Link
                href={`/${locale}/menu`}
                className="hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('menu')}
              </Link>
              <Link
                href={`/${locale}/about`}
                className="hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('about')}
              </Link>
              <Link
                href={`/${locale}/contact`}
                className="hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('contact')}
              </Link>
              {session?.user.role === 'MANAGER' ? (
                <>
                  <Link
                    href={`/${locale}/dashboard`}
                    className="hover:text-primary transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {t('dashboard')}
                  </Link>
                  <button
                    onClick={() => {
                      signOut()
                      setIsMenuOpen(false)
                    }}
                    className="text-left hover:text-primary transition-colors"
                  >
                    {t('sign_out')} ({session.user.name})
                  </button>
                </>
              ) : (
                <Link
                  href={`/${locale}/login`}
                  className="hover:text-primary transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t('manager_login')}
                </Link>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
