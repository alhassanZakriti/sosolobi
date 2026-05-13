import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Clock, Shield, Truck, Star, Phone } from 'lucide-react'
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
  const tMenu = await getTranslations({ locale, namespace: 'menu' })
  
  // Fetch featured menu items with badge
  const featuredItems = await prisma.menuItem.findMany({
    where: { isAvailable: true },
    take: 6,
    orderBy: { createdAt: 'desc' },
  })

  const categories = [
    { name: tMenu('soupes'), icon: '🥣', slug: 'soupes' },
    { name: tMenu('sandwichs'), icon: '🥪', slug: 'sandwichs' },
    { name: tMenu('nasi'), icon: '🍚', slug: 'nasi' },
    { name: tMenu('bami'), icon: '🍜', slug: 'bami' },
    { name: tMenu('extras'), icon: '➕', slug: 'extras' },
    { name: tMenu('boissons'), icon: '🥤', slug: 'boissons' },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Premium Hero Section */}
        <section className="relative h-screen min-h-[700px] flex items-center justify-center text-center text-light overflow-hidden">
          {/* Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-dark/95 via-dark/85 to-dark/70 z-10" />
          
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920')] bg-cover bg-center" />
          </div>
          
          <div className="relative z-20 container-custom px-4 animate-fade-in">
            {/* Animated Title */}
            <h1 className="text-6xl md:text-8xl font-cairo font-bold mb-6 animate-slide-up leading-tight">
              {t('hero_title')}
            </h1>
            <p className="text-xl md:text-3xl mb-10 max-w-3xl mx-auto text-gray-100 animate-slide-up" style={{animationDelay: '0.1s'}}>
              {t('hero_subtitle')}
            </p>
            
            {/* Dual CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 animate-slide-up" style={{animationDelay: '0.2s'}}>
              <a 
                href={`https://wa.me/212665918441`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
              >
                <Button size="lg" className="group flex gap-2 items-center text-lg px-8 py-6 bg-primary hover:bg-primary-hover shadow-2xl">
                  <Phone className="w-5 h-5" />
                  {t('order_whatsapp')}
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
              <Link href={`/${locale}/menu`}>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="text-lg px-8 py-6 border-2 border-light text-light hover:bg-light/10 backdrop-blur-sm"
                >
                  {t('explore_menu')}
                </Button>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-col md:flex-row gap-6 justify-center items-center text-sm md:text-base animate-slide-up" style={{animationDelay: '0.3s'}}>
              <div className="flex items-center gap-2 bg-light/10 backdrop-blur-md px-6 py-3 rounded-full border border-light/20">
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <span className="font-semibold">{t('satisfaction')}</span>
              </div>
              <div className="flex items-center gap-2 bg-light/10 backdrop-blur-md px-6 py-3 rounded-full border border-light/20">
                <Clock className="w-5 h-5 text-primary-light" />
                <span className="font-semibold">{t('delivery_time')}</span>
              </div>
              <div className="flex items-center gap-2 bg-light/10 backdrop-blur-md px-6 py-3 rounded-full border border-light/20">
                <Truck className="w-5 h-5 text-primary-light" />
                <span className="font-semibold">{t('delivery_fee')}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Premium Why Us Section */}
        <section className="py-20 bg-light">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              <div className="group relative bg-gray-50 rounded-2xl p-8 text-center transition-all duration-300 hover:shadow-2xl hover:scale-105 border-2 border-transparent hover:border-primary/20">
                <div className="bg-gradient-to-br from-primary to-primary-hover w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Truck className="w-10 h-10 text-light" />
                </div>
                <h3 className="text-2xl font-cairo font-bold mb-3">{t('fast_delivery')}</h3>
                <p className="text-gray-600 text-lg">{t('fast_delivery_desc')}</p>
              </div>

              <div className="group relative bg-gray-50 rounded-2xl p-8 text-center transition-all duration-300 hover:shadow-2xl hover:scale-105 border-2 border-transparent hover:border-primary/20">
                <div className="bg-gradient-to-br from-primary to-primary-hover w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Shield className="w-10 h-10 text-light" />
                </div>
                <h3 className="text-2xl font-cairo font-bold mb-3">{t('quality')}</h3>
                <p className="text-gray-600 text-lg">{t('quality_desc')}</p>
              </div>

              <div className="group relative bg-gray-50 rounded-2xl p-8 text-center transition-all duration-300 hover:shadow-2xl hover:scale-105 border-2 border-transparent hover:border-primary/20">
                <div className="bg-gradient-to-br from-primary to-primary-hover w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Clock className="w-10 h-10 text-light" />
                </div>
                <h3 className="text-2xl font-cairo font-bold mb-3">{t('open_daily')}</h3>
                <p className="text-gray-600 text-lg">{t('open_daily_desc')}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Premium Categories Grid */}
        <section className="py-20 bg-gradient-to-b from-gray-50 to-light">
          <div className="container-custom">
            <h2 className="text-5xl font-cairo font-bold text-center mb-4">
              {t('browse_categories')}
            </h2>
            <p className="text-center text-gray-600 text-lg mb-12 max-w-2xl mx-auto">
              Découvrez notre sélection de plats authentiques
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {categories.map((category, index) => (
                <Link
                  key={category.slug}
                  href={`/${locale}/menu?category=${category.slug}`}
                  className="group relative card p-6 text-center hover:shadow-2xl transition-all duration-500 hover:scale-110 overflow-hidden animate-fade-in"
                  style={{animationDelay: `${index * 0.1}s`}}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative z-10">
                    <div className="text-5xl mb-3 transform group-hover:scale-125 transition-transform duration-300">{category.icon}</div>
                    <h3 className="text-lg font-cairo font-bold group-hover:text-primary transition-colors">{category.name}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Premium Featured Items */}
        {featuredItems.length > 0 && (
          <section className="py-20 bg-dark text-light">
            <div className="container-custom">
              <div className="text-center mb-16">
                <h2 className="text-5xl font-cairo font-bold mb-4">{t('featured')}</h2>
                <p className="text-gray-300 text-xl max-w-2xl mx-auto">
                  {t('featured_desc')}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {featuredItems.map((item, index) => (
                  <div 
                    key={item.id} 
                    className="bg-light/5 backdrop-blur-sm rounded-2xl overflow-hidden group hover:bg-light/10 transition-all duration-300 border border-light/10 hover:border-primary/50 hover:scale-105 animate-fade-in"
                    style={{animationDelay: `${index * 0.1}s`}}
                  >
                    <div className="relative h-64 overflow-hidden">
                      <Image
                        src={item.imageUrl}
                        alt={item.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      {item.badge && (
                        <div className={`absolute top-4 right-4 px-4 py-2 rounded-full text-xs font-bold backdrop-blur-md ${
                          item.badge === 'Végétarien' 
                            ? 'bg-green-500/90 text-white' 
                            : 'bg-primary/90 text-white'
                        }`}>
                          {item.badge}
                        </div>
                      )}
                    </div>
                    <div className="p-6">
                      <h3 className="text-2xl font-cairo font-bold mb-2 text-light group-hover:text-primary transition-colors">{item.name}</h3>
                      <p className="text-gray-300 text-sm mb-4 line-clamp-2">
                        {item.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-3xl font-bold text-primary">
                          {item.price} MAD
                        </span>
                        <Link href={`/${locale}/menu`}>
                          <Button size="sm" className="group/btn">
                            {t('order_now')}
                            <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center mt-12">
                <Link href={`/${locale}/menu`}>
                  <Button variant="outline" size="lg" className="border-light text-light hover:bg-light/10">
                    {t('view_full_menu')}
                    <ArrowRight className="ml-2 w-5 h-5" />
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
