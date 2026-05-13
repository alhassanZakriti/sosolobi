'use client'

import { useTranslations, useLocale } from 'next-intl'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Heart, Award, Users, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function AboutPage() {
  const t = useTranslations('about')
  const tHome = useTranslations('home')
  const tContact = useTranslations('contact')
  const locale = useLocale()

  const values = [
    {
      icon: Sparkles,
      title: t('authenticity'),
      description: t('authenticity_desc'),
      color: 'bg-yellow-500/10 text-yellow-600'
    },
    {
      icon: Award,
      title: t('quality'),
      description: t('quality_desc'),
      color: 'bg-blue-500/10 text-blue-600'
    },
    {
      icon: Heart,
      title: t('passion'),
      description: t('passion_desc'),
      color: 'bg-red-500/10 text-red-600'
    },
    {
      icon: Users,
      title: t('community'),
      description: t('community_desc'),
      color: 'bg-green-500/10 text-green-600'
    }
  ]

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary via-red-600 to-red-800 text-white py-20">
          <div className="container-custom max-w-5xl text-center">
            <h1 className="text-5xl md:text-6xl font-cairo font-bold mb-6 animate-fade-in">{t('title')}</h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto animate-slide-up">
              {t('subtitle')}
            </p>
          </div>
        </section>

        {/* Our Story Section */}
        <section className="py-20 bg-white">
          <div className="container-custom max-w-6xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="animate-slide-in-right">
                <div className="relative w-full h-96 rounded-2xl overflow-hidden shadow-2xl">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                    <div className="text-center p-8">
                      <Heart className="w-24 h-24 text-primary mx-auto mb-4" />
                      <p className="text-3xl font-cairo font-bold text-dark">SosoLobi</p>
                      <p className="text-gray-600 mt-2">Cuisine Surinamaise</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="animate-slide-up">
                <h2 className="text-4xl font-cairo font-bold mb-6 text-dark">{t('our_story')}</h2>
                <p className="text-gray-700 text-lg leading-relaxed">
                  {t('our_story_desc')}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Our Mission Section */}
        <section className="py-20 bg-gray-50">
          <div className="container-custom max-w-6xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1 animate-slide-up">
                <h2 className="text-4xl font-cairo font-bold mb-6 text-dark">{t('our_mission')}</h2>
                <p className="text-gray-700 text-lg leading-relaxed">
                  {t('our_mission_desc')}
                </p>
              </div>

              <div className="order-1 md:order-2 animate-slide-in-right">
                <div className="relative w-full h-96 rounded-2xl overflow-hidden shadow-2xl">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-green-500/5 flex items-center justify-center">
                    <div className="text-center p-8">
                      <Award className="w-24 h-24 text-green-600 mx-auto mb-4" />
                      <p className="text-2xl font-cairo font-bold text-dark">Qualité Garantie</p>
                      <p className="text-gray-600 mt-2">Ingrédients frais & authentiques</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values Section */}
        <section className="py-20 bg-white">
          <div className="container-custom max-w-7xl">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-cairo font-bold mb-4 text-dark">{t('our_values')}</h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                {t('team_desc')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon
                return (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-8 shadow-md border border-gray-200 hover:shadow-xl transition-all duration-300 animate-slide-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className={`w-16 h-16 rounded-full ${value.color} flex items-center justify-center mb-6`}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-cairo font-bold mb-3 text-dark">{value.title}</h3>
                    <p className="text-gray-600">{value.description}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 bg-gray-50">
          <div className="container-custom max-w-5xl text-center">
            <div className="animate-fade-in">
              <Users className="w-16 h-16 text-primary mx-auto mb-6" />
              <h2 className="text-4xl font-cairo font-bold mb-6 text-dark">{t('team_title')}</h2>
              <p className="text-gray-700 text-lg leading-relaxed max-w-3xl mx-auto mb-8">
                {t('team_desc')}
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-primary via-red-600 to-red-800 text-white">
          <div className="container-custom max-w-4xl text-center">
            <div className="animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-cairo font-bold mb-6">{t('join_journey')}</h2>
              <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
                {t('join_journey_desc')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href={`/${locale}/menu`}>
                  <Button size="lg" className="bg-white text-primary hover:bg-gray-100 text-lg px-8 py-6 shadow-xl hover:shadow-2xl transition-all">
                    {tHome('explore_menu')}
                  </Button>
                </Link>
                <Link href={`/${locale}/contact`}>
                  <Button size="lg" variant="outline" className="bg-transparent border-2 border-white text-white hover:bg-white/10 text-lg px-8 py-6 shadow-xl">
                    {tContact('get_in_touch')}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
