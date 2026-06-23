import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { Providers } from '@/components/providers'
import { notFound } from 'next/navigation'
import { locales } from '@/i18n'
import Chatbot from '@/components/chatbot'

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  
  // Validate that the incoming `locale` parameter is valid
  if (!locales.includes(locale as any)) {
    notFound()
  }

  // Get messages for this locale
  const messages = await getMessages({ locale })

  // Determine text direction based on locale
  const direction = locale === 'ar' ? 'rtl' : 'ltr'

  return (
    <div dir={direction}>
      <NextIntlClientProvider messages={messages} locale={locale}>
        <Providers>
          {children}
          <Chatbot />
        </Providers>
      </NextIntlClientProvider>
    </div>
  )
}
