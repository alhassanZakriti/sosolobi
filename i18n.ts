import { notFound } from 'next/navigation'
import { getRequestConfig } from 'next-intl/server'
import enMessages from './messages/en.json'
import frMessages from './messages/fr.json'
import nlMessages from './messages/nl.json'
import arMessages from './messages/ar.json'

export const locales = ['en', 'fr', 'nl', 'ar'] as const
export const defaultLocale = 'en' as const

const messages = {
  en: enMessages,
  fr: frMessages,
  nl: nlMessages,
  ar: arMessages
}

export default getRequestConfig(async ({ locale }) => {
  // Don't validate locale here - middleware already handles it
  // Just return the messages for the requested locale or fallback to default
  const safeLocale = (locales.includes(locale as any) ? locale : defaultLocale) as keyof typeof messages

  return {
    locale: safeLocale,
    messages: messages[safeLocale]
  }
})
