'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { useCartStore } from '@/store/cart'
import { formatPrice } from '@/lib/utils'
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'

export default function CartPage() {
  const router = useRouter()
  const { items, updateQuantity, removeItem, getTotalPrice } = useCartStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  const handleCheckout = () => {
    router.push('/checkout')
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header />
        <main className="flex-1 flex items-center justify-center py-20">
          <div className="text-center animate-fade-in">
            <div className="w-32 h-32 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
              <ShoppingBag className="w-16 h-16 text-gray-300" />
            </div>
            <h2 className="text-4xl font-cairo font-bold mb-4 text-dark">Votre panier est vide</h2>
            <p className="text-gray-600 text-lg mb-8">
              Ajoutez des plats délicieux depuis notre menu!
            </p>
            <Link href="/menu">
              <Button size="lg" className="animate-bounce-once">Voir le Menu</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1 py-12">
        <div className="container-custom">
          <div className="mb-12 animate-fade-in">
            <h1 className="text-5xl font-cairo font-bold mb-2 text-dark">Votre Panier</h1>
            <p className="text-gray-600 text-lg">{items.length} article{items.length > 1 ? 's' : ''}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item, index) => (
                <div 
                  key={item.id} 
                  className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-200 animate-slide-up"
                  style={{animationDelay: `${index * 0.1}s`}}
                >
                  <div className="flex gap-6">
                    <div className="relative w-28 h-28 flex-shrink-0 rounded-xl overflow-hidden group">
                      <Image
                        src={item.imageUrl}
                        alt={item.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>

                    <div className="flex-1">
                      <h3 className="text-xl font-cairo font-bold mb-2 text-dark">
                        {item.name}
                      </h3>
                      <p className="text-primary font-bold text-lg">
                        {formatPrice(item.price)}
                      </p>
                    </div>

                    <div className="flex flex-col items-end justify-between">
                      {/* Quantity Controls */}
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-10 h-10 rounded-full bg-gray-100 hover:bg-primary hover:text-white flex items-center justify-center transition-all duration-200 shadow-sm hover:shadow-md"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-12 text-center font-bold text-lg">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-10 h-10 rounded-full bg-gray-100 hover:bg-primary hover:text-white flex items-center justify-center transition-all duration-200 shadow-sm hover:shadow-md"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-red-500 hover:text-red-700 hover:scale-110 transition-all duration-200"
                        title="Supprimer"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-8 sticky top-24 shadow-md border border-gray-200 animate-fade-in">
                <h2 className="text-3xl font-cairo font-bold mb-8 text-dark">
                  Résumé
                </h2>

                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-gray-600 text-lg">
                    <span>Sous-total</span>
                    <span className="font-semibold">{formatPrice(getTotalPrice())}</span>
                  </div>
                  <div className="flex justify-between text-gray-600 text-lg">
                    <span>Frais de livraison</span>
                    <span className="font-semibold">{formatPrice(10)}</span>
                  </div>
                  <div className="border-t-2 border-gray-200 pt-4 flex justify-between text-2xl font-bold">
                    <span className="text-dark">Total</span>
                    <span className="text-primary">
                      {formatPrice(getTotalPrice() + 10)}
                    </span>
                  </div>
                </div>

                <Button
                  onClick={handleCheckout}
                  className="w-full mb-3 text-lg py-6 shadow-lg hover:shadow-xl transition-all"
                  size="lg"
                >
                  Commander
                </Button>

                <Link href="/menu">
                  <Button
                    variant="outline"
                    className="w-full border-2 hover:bg-gray-50 text-lg py-6"
                  >
                    Continuer les achats
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
