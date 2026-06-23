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
    { name: tMenu('plats-riz'), icon: '🍚', slug: 'plats-riz' },
    { name: tMenu('nasi'), icon: '🍛', slug: 'nasi' },
    { name: tMenu('bami'), icon: '🍜', slug: 'bami' },
    { name: tMenu('mix'), icon: '🔀', slug: 'mix' },
    { name: tMenu('extras'), icon: '➕', slug: 'extras' },
    { name: tMenu('boissons'), icon: '🥤', slug: 'boissons' },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Premium Hero Section - PDF Design Spec */}
        <section className="relative h-screen min-h-[700px] flex items-center justify-center text-center overflow-hidden bg-white">
          {/* Signature Red Vertical Stripe - Left Side (from PDF) */}
          <div className="absolute left-0 top-0 bottom-0 w-2 z-30" style={{backgroundColor: '#E50914'}}></div>
          
          {/* Subtle Background Image */}
          <div className="absolute inset-0 z-0 opacity-10">
            <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920')] bg-cover bg-center" />
          </div>
          
          <div className="relative z-20 container-custom px-4 animate-fade-in">
            {/* Bold Title - Deep Black #1A1A1A */}
            <h1 className="text-6xl md:text-8xl font-cairo font-black mb-6 animate-slide-up leading-tight tracking-tight" style={{color: '#1A1A1A'}}>
              {t('hero_title')}
            </h1>
            <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto font-medium animate-slide-up" style={{color: '#1A1A1A', animationDelay: '0.1s'}}>
              {t('hero_subtitle')}
            </p>
            
            {/* Bold CTA Buttons - Strong Red #E50914 */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 animate-slide-up" style={{animationDelay: '0.2s'}}>
              <a 
                href={`https://wa.me/212665918441`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
              >
                <Button size="lg" className="group flex gap-2 items-center text-lg px-10 py-7 text-white shadow-2xl font-bold" style={{backgroundColor: '#E50914'}}>
                  <Phone className="w-6 h-6" />
                  {t('order_whatsapp')}
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
              <Link href={`/${locale}/menu`}>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="text-lg px-10 py-7 border-2 text-white hover:text-white font-bold transition-all"
                  style={{borderColor: '#1A1A1A', backgroundColor: '#1A1A1A'}}
                >
                  {t('explore_menu')}
                </Button>
              </Link>
            </div>

            {/* Trust Badges - Clean White with Red Accents */}
            <div className="flex flex-col md:flex-row gap-6 justify-center items-center text-sm md:text-base animate-slide-up" style={{animationDelay: '0.3s'}}>
              <div className="flex items-center gap-2 bg-white px-6 py-3 rounded-sm shadow-lg border-l-4" style={{borderLeftColor: '#E50914'}}>
                <Star className="w-5 h-5 fill-current" style={{color: '#E50914'}} />
                <span className="font-bold" style={{color: '#1A1A1A'}}>{t('satisfaction')}</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-6 py-3 rounded-sm shadow-lg border-l-4" style={{borderLeftColor: '#1A1A1A'}}>
                <Clock className="w-5 h-5" style={{color: '#1A1A1A'}} />
                <span className="font-bold" style={{color: '#1A1A1A'}}>{t('delivery_time')}</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-6 py-3 rounded-sm shadow-lg border-l-4" style={{borderLeftColor: '#E50914'}}>
                <Truck className="w-5 h-5" style={{color: '#E50914'}} />
                <span className="font-bold" style={{color: '#1A1A1A'}}>{t('delivery_fee')}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Premium Why Us Section - Clean White Background */}
        <section className="py-20 bg-white relative overflow-hidden">
          {/* Signature Red Stripe - Right Side */}
          <div className="absolute right-0 top-0 bottom-0 w-2 z-10" style={{backgroundColor: '#E50914'}}></div>
          
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              <div className="group relative bg-white rounded-sm p-8 text-center transition-all duration-300 hover:shadow-2xl border-l-4" style={{borderLeftColor: '#1A1A1A'}}>
                <div className="w-20 h-20 rounded-sm flex items-center justify-center mx-auto mb-6 transition-all" style={{backgroundColor: '#1A1A1A'}}>
                  <Truck className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-cairo font-black mb-3" style={{color: '#1A1A1A'}}>{t('fast_delivery')}</h3>
                <p className="text-lg font-medium" style={{color: '#1A1A1A'}}>{t('fast_delivery_desc')}</p>
              </div>

              <div className="group relative bg-white rounded-sm p-8 text-center transition-all duration-300 hover:shadow-2xl border-l-4" style={{borderLeftColor: '#E50914'}}>
                <div className="w-20 h-20 rounded-sm flex items-center justify-center mx-auto mb-6 transition-all" style={{backgroundColor: '#E50914'}}>
                  <Shield className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-cairo font-black mb-3" style={{color: '#1A1A1A'}}>{t('quality')}</h3>
                <p className="text-lg font-medium" style={{color: '#1A1A1A'}}>{t('quality_desc')}</p>
              </div>

              <div className="group relative bg-white rounded-sm p-8 text-center transition-all duration-300 hover:shadow-2xl border-l-4" style={{borderLeftColor: '#1A1A1A'}}>
                <div className="w-20 h-20 rounded-sm flex items-center justify-center mx-auto mb-6 transition-all" style={{backgroundColor: '#1A1A1A'}}>
                  <Clock className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-cairo font-black mb-3" style={{color: '#1A1A1A'}}>{t('open_daily')}</h3>
                <p className="text-lg font-medium" style={{color: '#1A1A1A'}}>{t('open_daily_desc')}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Premium Categories Grid - Pure White Background */}
        <section className="py-20 bg-white relative overflow-hidden">
          {/* Signature Red Stripe - Left Side */}
          <div className="absolute left-0 top-0 bottom-0 w-2 z-10" style={{backgroundColor: '#E50914'}}></div>
          
          <div className="container-custom">
            <h2 className="text-5xl font-cairo font-black text-center mb-4 tracking-tight" style={{color: '#1A1A1A'}}>
              {t('browse_categories')}
            </h2>
            <p className="text-center text-lg mb-12 max-w-2xl mx-auto font-medium" style={{color: '#1A1A1A'}}>
              Découvrez notre sélection de plats authentiques
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6">
              {categories.map((category, index) => (
                <Link
                  key={category.slug}
                  href={`/${locale}/menu?category=${category.slug}`}
                  className="group relative bg-white p-6 text-center hover:shadow-2xl transition-all duration-500 hover:scale-105 overflow-hidden animate-fade-in border-l-4 border-transparent rounded-sm"
                  style={{animationDelay: `${index * 0.1}s`}}
                >
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300" style={{backgroundColor: '#1A1A1A'}} />
                  <div className="relative z-10">
                    <div className="text-5xl mb-3 transform group-hover:scale-125 transition-transform duration-300">{category.icon}</div>
                    <h3 className="text-lg font-cairo font-bold transition-colors" style={{color: '#1A1A1A'}}>{category.name}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Premium Featured Items - High Contrast Design */}
        {featuredItems.length > 0 && (
          <section className="py-20 relative overflow-hidden" style={{backgroundColor: '#1A1A1A'}}>
            {/* Signature Red Stripes */}
            <div className="absolute left-0 top-0 bottom-0 w-1" style={{backgroundColor: '#E50914'}}></div>
            <div className="absolute right-0 top-0 bottom-0 w-1" style={{backgroundColor: '#E50914'}}></div>
            
            <div className="container-custom">
              <div className="text-center mb-16">
                <h2 className="text-5xl font-cairo font-black mb-4 tracking-tight text-white">{t('featured')}</h2>
                <p className="text-white text-xl max-w-2xl mx-auto font-medium">
                  {t('featured_desc')}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {featuredItems.map((item, index) => (
                  <div 
                    key={item.id} 
                    className="bg-white rounded-sm overflow-hidden group hover:shadow-2xl transition-all duration-300 border-l-4 hover:scale-105 animate-fade-in"
                    style={{animationDelay: `${index * 0.1}s`, borderLeftColor: '#E50914'}}
                  >
                    <div className="relative h-64 overflow-hidden">
                      <Image
                        src={item.imageUrl}
                        alt={item.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      {item.badge && (
                        <div className={`absolute top-4 right-4 px-4 py-2 rounded-sm text-xs font-black ${
                          item.badge === 'Végétarien' 
                            ? 'bg-green-600 text-white' 
                            : 'text-white'
                        }`} style={{backgroundColor: item.badge === 'Végétarien' ? undefined : '#1A1A1A'}}>
                          {item.badge}
                        </div>
                      )}
                    </div>
                    <div className="p-6">
                      <h3 className="text-2xl font-cairo font-black mb-2 transition-colors" style={{color: '#1A1A1A'}}>{item.name}</h3>
                      <p className="text-sm mb-4 line-clamp-2 font-medium" style={{color: '#1A1A1A'}}>
                        {item.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-3xl font-black" style={{color: '#E50914'}}>
                          {item.price} DH
                        </span>
                        <Link href={`/${locale}/menu`}>
                          <Button size="sm" className="group/btn text-white font-bold" style={{backgroundColor: '#1A1A1A'}}>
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
                  <Button variant="outline" size="lg" className="border-2 text-white hover:text-white font-bold" style={{borderColor: '#FFFFFF', backgroundColor: 'transparent'}}>
                    {t('view_full_menu')}
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* Bold CTA Section - Pure White with Red Accent */}
        <section className="py-20 bg-white relative overflow-hidden border-t-4" style={{borderTopColor: '#E50914'}}>
          {/* Signature Red Stripe */}
          <div className="absolute left-0 top-0 bottom-0 w-2 z-10" style={{backgroundColor: '#E50914'}}></div>
          
          <div className="container-custom text-center relative z-20">
            <h2 className="text-5xl md:text-6xl font-cairo font-black mb-6 tracking-tight" style={{color: '#1A1A1A'}}>
              {t('cta_title')}
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto font-medium" style={{color: '#1A1A1A'}}>
              {t('cta_subtitle')}
            </p>
            <Link href={`/${locale}/menu`}>
              <Button size="lg" className="group flex gap-2 items-center mx-auto text-white font-bold text-lg px-10 py-7 shadow-2xl" style={{backgroundColor: '#E50914'}}>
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
