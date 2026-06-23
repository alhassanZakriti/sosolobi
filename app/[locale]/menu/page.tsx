'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { MenuItemCard } from '@/components/menu-item-card'
import { LoadingSkeleton } from '@/components/ui/loading'
import { useCartStore } from '@/store/cart'
import toast from 'react-hot-toast'
import { Search } from 'lucide-react'

interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  category: string
  imageUrl: string
  isAvailable: boolean
  badge?: string | null
}

function MenuContent() {
  const t = useTranslations('menu')
  const searchParams = useSearchParams()
  const addItem = useCartStore((state) => state.addItem)
  
  const categories = [
    { label: t('all'), value: '', emoji: '🍽️' },
    { label: t('soupes'), value: 'soupes', emoji: '🥣' },
    { label: t('sandwichs'), value: 'sandwichs', emoji: '🥪' },
    { label: t('plats-riz'), value: 'plats-riz', emoji: '🍚' },
    { label: t('nasi'), value: 'nasi', emoji: '🍛' },
    { label: t('bami'), value: 'bami', emoji: '🍜' },
    { label: t('mix'), value: 'mix', emoji: '🔀' },
    { label: t('extras'), value: 'extras', emoji: '➕' },
    { label: t('boissons'), value: 'boissons', emoji: '🥤' },
  ]
  
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get('category') || ''
  )
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    fetchMenuItems()
  }, [selectedCategory])

  const fetchMenuItems = async () => {
    setIsLoading(true)
    try {
      const url = selectedCategory
        ? `/api/menu?category=${selectedCategory}`
        : '/api/menu'
      
      const response = await fetch(url)
      const data = await response.json()
      setMenuItems(data)
    } catch (error) {
      toast.error('Failed to load menu items')
    } finally {
      setIsLoading(false)
    }
  }

  const filteredItems = menuItems.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleAddToCart = (item: MenuItem) => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      imageUrl: item.imageUrl,
    })
    toast.success(t('add_to_cart'))
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1 pt-8 pb-20">
        <div className="container-custom">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-cairo font-bold mb-4 text-dark">{t('title')}</h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              {t('subtitle')}
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8 animate-slide-up">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder={t('search')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-sm hover:shadow-md text-lg"
              />
            </div>
          </div>

          {/* Sticky Category Tabs */}
          <div className="sticky top-20 z-40 bg-gray-50/95 backdrop-blur-md py-4 -mx-4 px-4 mb-12 border-b border-gray-200">
            <div className="flex flex-wrap justify-center gap-3 animate-slide-up">
              {categories.map((category, index) => (
                <button
                  key={category.value}
                  onClick={() => setSelectedCategory(category.value)}
                  className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 shadow-sm hover:shadow-md animate-fade-in ${
                    selectedCategory === category.value
                      ? 'bg-primary text-light scale-110 shadow-lg'
                      : 'bg-white text-dark hover:bg-gray-100 hover:scale-105'
                  }`}
                  style={{animationDelay: `${index * 0.05}s`}}
                >
                  <span className="text-xl">{category.emoji}</span>
                  <span>{category.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Menu Items Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <LoadingSkeleton key={i} />
              ))}
            </div>
          ) : filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredItems.map((item, index) => (
                <div 
                  key={item.id}
                  className="animate-fade-in"
                  style={{animationDelay: `${index * 0.1}s`}}
                >
                  <MenuItemCard
                    {...item}
                    onAddToCart={() => handleAddToCart(item)}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 animate-fade-in">
              <div className="text-8xl mb-4">🔍</div>
              <p className="text-gray-500 text-xl font-semibold mb-2">
                {t('no_items')}
              </p>
              <p className="text-gray-400">
                {t('try_another')}
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default function MenuPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><LoadingSkeleton /></div>}>
      <MenuContent />
    </Suspense>
  )
}
