'use client'

import { useState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function ContactPage() {
  const t = useTranslations('contact')
  const tCommon = useTranslations('common')
  const locale = useLocale()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Simulate form submission
    setTimeout(() => {
      alert('Message sent successfully!')
      setFormData({ name: '', email: '', subject: '', message: '' })
      setLoading(false)
    }, 1000)
  }

  const handleWhatsApp = () => {
    const message = encodeURIComponent('Hello! I would like to get in touch with SosoLobi.')
    window.open(`https://wa.me/212665918441?text=${message}`, '_blank')
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1 py-12">
        <div className="container-custom max-w-7xl">
          {/* Header */}
          <div className="mb-12 text-center animate-fade-in">
            <h1 className="text-5xl font-cairo font-bold mb-4 text-dark">{t('title')}</h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">{t('subtitle')}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-6">
              {/* Get in Touch Card */}
              <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-200 animate-slide-up">
                <h2 className="text-2xl font-cairo font-bold mb-4 text-dark">{t('get_in_touch')}</h2>
                <p className="text-gray-600 mb-6">{t('get_in_touch_desc')}</p>

                <div className="space-y-6">
                  {/* Location */}
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-dark mb-1">{t('location')}</h3>
                      <p className="text-gray-600 text-sm">
                        Tanger City Mall, Étage 2 - Mag. 2.10<br />
                        90000 Tanger, Maroc
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-dark mb-1">{t('call_us')}</h3>
                      <a href="tel:+212665918441" className="text-primary hover:text-primary-hover text-sm">
                        +212 6 65 91 84 41
                      </a>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-dark mb-1">{t('contact_hours')}</h3>
                      <p className="text-gray-600 text-sm">
                        Lun–Jeu: 12:00 – 23:30<br />
                        Ven–Sam: 12:00 – 00:00<br />
                        Dim: 12:00 – 23:30
                      </p>
                    </div>
                  </div>
                </div>

                {/* WhatsApp Button */}
                <Button
                  onClick={handleWhatsApp}
                  className="w-full mt-8 bg-green-600 hover:bg-green-700 text-white"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  {t('whatsapp_us')}
                </Button>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-200 animate-slide-up" style={{animationDelay: '0.1s'}}>
                <h2 className="text-3xl font-cairo font-bold mb-6 text-dark">{t('send_message')}</h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-2">
                        {t('name')}
                      </label>
                      <Input
                        id="name"
                        type="text"
                        required
                        placeholder={t('name_placeholder')}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2">
                        {t('email')}
                      </label>
                      <Input
                        id="email"
                        type="email"
                        required
                        placeholder={t('email_placeholder')}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-bold text-gray-700 mb-2">
                      {t('subject')}
                    </label>
                    <Input
                      id="subject"
                      type="text"
                      required
                      placeholder={t('subject_placeholder')}
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-2">
                      {t('message')}
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={6}
                      placeholder={t('message_placeholder')}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full text-lg py-6 shadow-lg hover:shadow-xl transition-all"
                    disabled={loading}
                  >
                    {loading ? t('sending') : t('send_message')}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
