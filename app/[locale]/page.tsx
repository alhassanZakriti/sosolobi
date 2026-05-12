import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Clock, Shield, Truck } from 'lucide-react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { prisma } from '@/lib/prisma'
import { getTranslations } from 'next-intl/server'

// Force dynamic rendering to avoid database queries during build
export const dynamic = 'force-dynamic'

export default async function HomePage({
  params
}: {
  params: Promise<{ locale: string }>
}) {
  // Await params as required by Next.js 15+
  const { locale } = await params
  
  // Get translations for this page - pass locale explicitly
  const t = await getTranslations({ locale, namespace: 'home' })
  const tCategories = await getTranslations({ locale, namespace: 'categories' })
  
  // Fetch featured menu items
  const featuredItems = await prisma.menuItem.findMany({
    where: { isAvailable: true },
    take: 6,
    orderBy: { createdAt: 'desc' },
  })

  const categories = [
    { name: tCategories('starters'), icon: '🥗', slug: 'starters' },
    { name: tCategories('mains'), icon: '🍛', slug: 'mains' },
    { name: tCategories('drinks'), icon: '🥤', slug: 'drinks' },
    { name: tCategories('desserts'), icon: '🍰', slug: 'desserts' },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[600px] flex items-center justify-center text-center text-light">
          <div className="absolute inset-0 bg-gradient-to-r from-dark/90 to-dark/70 z-10" />
          <div className="absolute inset-0">
            <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920')] bg-cover bg-center" />
          </div>
          
          <div className="relative z-20 container-custom px-4">
            <h1 className="text-5xl md:text-7xl font-cairo font-bold mb-6">
              {t('hero_title')}
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto text-gray-200">
              {t('hero_subtitle')}
            </p>
            <Link href={`/${locale}/menu`}>
              <Button size="lg" className="group flex gap-2 items-center mx-auto">
                {t('order_now')}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 bg-gray-50">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Truck className="w-8 h-8 text-light" />
                </div>
                <h3 className="text-xl font-cairo font-bold mb-2">{t('fast_delivery')}</h3>
                <p className="text-gray-600">{t('fast_delivery_desc')}</p>
              </div>

              <div className="text-center">
                <div className="bg-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-light" />
                </div>
                <h3 className="text-xl font-cairo font-bold mb-2">{t('quality')}</h3>
                <p className="text-gray-600">{t('quality_desc')}</p>
              </div>

              <div className="text-center">
                <div className="bg-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-light" />
                </div>
                <h3 className="text-xl font-cairo font-bold mb-2">{t('open_daily')}</h3>
                <p className="text-gray-600">{t('open_daily_desc')}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-16">
          <div className="container-custom">
            <h2 className="text-4xl font-cairo font-bold text-center mb-12">
              {t('browse_categories')}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/${locale}/menu?category=${category.slug}`}
                  className="card p-8 text-center hover:shadow-2xl transition-all duration-300 hover:scale-105"
                >
                  <div className="text-6xl mb-4">{category.icon}</div>
                  <h3 className="text-xl font-cairo font-bold">{category.name}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Items */}
        {featuredItems.length > 0 && (
          <section className="py-16 bg-gray-50">
            <div className="container-custom">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-cairo font-bold mb-4">{t('featured')}</h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  {t('featured_desc')}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {featuredItems.map((item: any) => (
                  <div key={item.id} className="card overflow-hidden group">
                    <div className="relative h-56">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-cairo font-bold mb-2">{item.name}</h3>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {item.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-primary">
                          €{item.price.toFixed(2)}
                        </span>
                        <Link href={`/${locale}/menu`}>
                          <Button size="sm">{t('order_now')}</Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center mt-12">
                <Link href={`/${locale}/menu`}>
                  <Button variant="outline" size="lg">
                    {t('view_full_menu')}
                  </Button>
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* CTA Section */}
        <section className="py-20 bg-dark text-light">
          <div className="container-custom text-center">
            <h2 className="text-4xl font-cairo font-bold mb-6">
              {t('cta_title')}
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              {t('cta_subtitle')}
            </p>
            <Link href={`/${locale}/menu`}>
              <Button size="lg" className="group flex gap-2 items-center mx-auto">
                {t('start_order')}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
