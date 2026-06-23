'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { useCartStore } from '@/store/cart'
import toast from 'react-hot-toast'
import Image from 'next/image'
import { ShoppingCart } from 'lucide-react'

// Client-specified menu items
const MENU_ITEMS = {
  'category-a': {
    title: 'Category A: Roti Dishes',
    items: [
      {
        id: 'roti-kip',
        name: 'Roti Kip (Roti Chicken)',
        price: 85,
        description: 'Suriname flatbread served with traditional spiced chicken, potatoes, and long beans (kouseband).',
        imageUrl: '/images/food/roti-chicken.jpg',
      },
      {
        id: 'roti-lam',
        name: 'Roti Lam (Roti Lamb)',
        price: 110,
        description: 'Suriname flatbread served with tender spiced lamb, potatoes, and long beans.',
        imageUrl: '/images/food/roti-lamb.jpg',
      },
      {
        id: 'roti-veg',
        name: 'Roti Vegetarisch (Vegetarian Roti)',
        price: 75,
        description: 'Suriname flatbread served with spiced potatoes, long beans, and tempeh or pumpkin.',
        imageUrl: '/images/food/roti-veg.jpg',
      },
    ],
  },
  'category-b': {
    title: 'Category B: Rice & Noodle Dishes',
    items: [
      {
        id: 'nasi-goreng',
        name: 'Surinaamse Nasi Goreng (Surinamese Fried Rice)',
        price: 80,
        description: 'Fragrant stir-fried rice seasoned with Surinamese spices, served with marinated chicken.',
        imageUrl: '/images/food/nasi-goreng.jpg',
      },
      {
        id: 'bami',
        name: 'Surinaamse Bami (Surinamese Fried Noodles)',
        price: 80,
        description: 'Stir-fried Indonesian-style noodles with a Surinamese twist, served with marinated chicken.',
        imageUrl: '/images/food/bami.jpg',
      },
      {
        id: 'pom',
        name: 'Pom met Rijst (Pom with Rice)',
        price: 95,
        description: 'An oven-baked Surinamese celebration dish made from tayer root and chicken, served with white rice.',
        imageUrl: '/images/food/pom.jpg',
      },
      {
        id: 'moksi-meti',
        name: 'Moksi Meti (Mixed Meat Rice)',
        price: 105,
        description: 'White rice or fried rice topped with a combination of roasted meats and crispy chicken.',
        imageUrl: '/images/food/moksi-meti.jpg',
      },
    ],
  },
  'category-c': {
    title: 'Category C: Sides & Snacks',
    items: [
      {
        id: 'bara',
        name: 'Bara',
        price: 30,
        description: 'A savory fried Surinamese-Indian doughnut made from split peas and spinach, served with spicy chutney.',
        imageUrl: '/images/food/bara.jpg',
      },
      {
        id: 'broodjes',
        name: 'Surinaamse Broodjes (Surinamese Sandwiches)',
        price: 45,
        description: 'Soft buns filled with your choice of Pom, Curry Chicken (Kip Kerrie), or Salted Cod (Bakkeljauw).',
        imageUrl: '/images/food/broodjes.jpg',
      },
      {
        id: 'bakabana',
        name: 'Bakabana',
        price: 35,
        description: 'Fried plantain fritter served with a sweet and savory peanut sauce.',
        imageUrl: '/images/food/bakabana.jpg',
      },
    ],
  },
}

export default function MenuPage() {
  const t = useTranslations('menu')
  const addItem = useCartStore((state) => state.addItem)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const categories = [
    { label: 'All Dishes', value: 'all' },
    { label: 'Roti Dishes', value: 'category-a' },
    { label: 'Rice & Noodles', value: 'category-b' },
    { label: 'Sides & Snacks', value: 'category-c' },
  ]

  const handleAddToCart = (item: any) => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      imageUrl: item.imageUrl,
    })
    toast.success(`${item.name} added to cart!`)
  }

  const displayCategories = selectedCategory === 'all' 
    ? Object.entries(MENU_ITEMS)
    : [[selectedCategory, MENU_ITEMS[selectedCategory as keyof typeof MENU_ITEMS]]]

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1 pt-8 pb-20">
        <div className="container-custom">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-cairo font-black mb-4" style={{color: '#1A1A1A'}}>Our Menu</h1>
            <p className="text-lg max-w-2xl mx-auto font-medium" style={{color: '#1A1A1A'}}>
              Authentic Surinamese cuisine with Moroccan hospitality
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className="px-6 py-3 rounded-sm font-bold transition-all hover:shadow-lg"
                style={{
                  backgroundColor: selectedCategory === cat.value ? '#E50914' : '#FFFFFF',
                  color: selectedCategory === cat.value ? '#FFFFFF' : '#1A1A1A',
                  border: `2px solid ${selectedCategory === cat.value ? '#E50914' : '#1A1A1A'}`,
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Menu Items by Category */}
          {displayCategories.map(([categoryKey, categoryData]) => (
            <section key={categoryKey} className="mb-16">
              {/* Category Header - Strong Red per Client Spec */}
              <div className="mb-8 pb-4 border-b-4" style={{borderColor: '#E50914'}}>
                <h2 className="text-3xl md:text-4xl font-cairo font-black" style={{color: '#E50914'}}>
                  {categoryData.title}
                </h2>
              </div>

              {/* Items Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {categoryData.items.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-sm overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 border-l-4"
                    style={{borderLeftColor: '#E50914'}}
                  >
                    <div className="relative h-64 overflow-hidden">
                      <Image
                        src={item.imageUrl}
                        alt={item.name}
                        fill
                        className="object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.src = '/images/food/placeholder.jpg'
                        }}
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-cairo font-black mb-2" style={{color: '#1A1A1A'}}>
                        {item.name}
                      </h3>
                      <p className="text-sm mb-4 font-medium" style={{color: '#1A1A1A'}}>
                        {item.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-3xl font-black" style={{color: '#E50914'}}>
                          {item.price} DH
                        </span>
                        <button
                          onClick={() => handleAddToCart(item)}
                          className="flex items-center gap-2 px-4 py-2 rounded-sm text-white font-bold hover:opacity-90 transition-opacity"
                          style={{backgroundColor: '#1A1A1A'}}
                        >
                          <ShoppingCart className="w-4 h-4" />
                          Add
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  )
}
