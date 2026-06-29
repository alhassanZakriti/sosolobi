'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useCartStore } from '@/store/cart'
import { formatPrice } from '@/lib/utils'
import { sendOrderViaWhatsApp } from '@/lib/whatsapp'
import toast from 'react-hot-toast'
import { MapPin, User, MessageCircle, Phone } from 'lucide-react'

export default function CheckoutPage() {
  const router = useRouter()
  const { items, getTotalPrice, clearCart } = useCartStore()
  const [isLoading, setIsLoading] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [customerName, setCustomerName] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [deliveryAddress, setDeliveryAddress] = useState({
    street: '',
    city: '',
    zipCode: '',
    notes: '',
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  if (items.length === 0) {
    router.push('/cart')
    return null
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!customerName.trim()) {
      toast.error('Please enter your name')
      return
    }

    if (!deliveryAddress.street || !deliveryAddress.city || !deliveryAddress.zipCode) {
      toast.error('Please fill in all required address fields')
      return
    }

    setIsLoading(true)

    try {
      // Format the full delivery address
      const fullAddress = `${deliveryAddress.street}, ${deliveryAddress.city}, ${deliveryAddress.zipCode}${deliveryAddress.notes ? ` - ${deliveryAddress.notes}` : ''}`

      // Calculate total with delivery fee
      const totalWithDelivery = getTotalPrice() + deliveryFee

      // Optional: Save order to database with PENDING_WHATSAPP status
      try {
        await fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            customerName: customerName.trim(),
            phoneNumber: phoneNumber.trim() || null,
            deliveryAddress: fullAddress,
            items: items.map((item) => ({
              menuItemId: item.id,
              quantity: item.quantity,
              unitPrice: item.price,
            })),
            totalPrice: totalWithDelivery,
            status: 'PENDING_WHATSAPP',
          }),
        })
      } catch (error) {
        // Continue even if database save fails
        console.error('Failed to save order to database:', error)
      }

      // Send order via WhatsApp
      sendOrderViaWhatsApp({
        customerName: customerName.trim(),
        deliveryAddress: fullAddress,
        phoneNumber: phoneNumber.trim() || undefined,
        items,
        totalPrice: totalWithDelivery,
      })

      // Clear cart and show success message
      clearCart()
      
      toast.success(
        'Order sent! Please press Send on WhatsApp to confirm your order. ❤️',
        { duration: 6000 }
      )

      // Redirect to confirmation page after a brief delay
      setTimeout(() => {
        router.push('/')
      }, 2000)
    } catch (error) {
      toast.error('Failed to send order. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const deliveryFee = 10
  const subtotal = getTotalPrice()
  const total = subtotal + deliveryFee

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1 py-12">
        <div className="container-custom max-w-5xl">
          <div className="mb-12 animate-fade-in">
            <h1 className="text-5xl font-cairo font-bold mb-2 text-dark">Finaliser la commande</h1>
            <p className="text-gray-600 text-lg">Compléter vos informations de livraison</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Delivery Information */}
              <div className="lg:col-span-2 space-y-6">
                {/* Customer Name */}
                <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-200 animate-slide-up">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <User className="w-6 h-6 text-primary" />
                    </div>
                    <h2 className="text-2xl font-cairo font-bold text-dark">
                      Informations Client
                    </h2>
                  </div>

                  <div className="space-y-4">
                    <Input
                      label="Votre Nom *"
                      placeholder="Jean Dupont"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      required
                    />
                    
                    <Input
                      label="Numéro de Téléphone (Optionnel)"
                      placeholder="+212 6 12 34 56 78"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      type="tel"
                    />
                  </div>
                </div>

                {/* Delivery Address */}
                <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-200 animate-slide-up" style={{animationDelay: '0.1s'}}>
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <h2 className="text-2xl font-cairo font-bold text-dark">
                      Adresse de Livraison
                    </h2>
                  </div>

                  <div className="space-y-4">
                    <Input
                      label="Adresse *"
                      placeholder="123 Rue Principale"
                      value={deliveryAddress.street}
                      onChange={(e) =>
                        setDeliveryAddress({ ...deliveryAddress, street: e.target.value })
                      }
                      required
                    />

                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        label="Ville *"
                        placeholder="Tanger"
                        value={deliveryAddress.city}
                        onChange={(e) =>
                          setDeliveryAddress({ ...deliveryAddress, city: e.target.value })
                        }
                        required
                      />
                      <Input
                        label="Code Postal *"
                        placeholder="90000"
                        value={deliveryAddress.zipCode}
                        onChange={(e) =>
                          setDeliveryAddress({ ...deliveryAddress, zipCode: e.target.value })
                        }
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Notes de Livraison (Optionnel)
                      </label>
                      <textarea
                        placeholder="Sonnez à la porte, numéro d'appartement, etc."
                        value={deliveryAddress.notes}
                        onChange={(e) =>
                          setDeliveryAddress({ ...deliveryAddress, notes: e.target.value })
                        }
                        rows={3}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-200 animate-slide-up" style={{animationDelay: '0.2s'}}>
                  <h2 className="text-2xl font-cairo font-bold mb-6 text-dark">
                    Articles Commandés
                  </h2>
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div key={item.id} className="flex justify-between py-2 border-b border-gray-100 last:border-0">
                        <span className="text-gray-700 font-medium">
                          {item.quantity}x {item.name}
                        </span>
                        <span className="font-bold text-dark">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl p-8 sticky top-24 shadow-lg border border-gray-200 animate-fade-in">
                  <h2 className="text-3xl font-cairo font-bold mb-8 text-dark">
                    Total
                  </h2>

                  <div className="space-y-4 mb-8">
                    <div className="flex justify-between text-gray-600 text-lg">
                      <span>Sous-total</span>
                      <span className="font-semibold">{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-gray-600 text-lg">
                      <span>Frais de livraison</span>
                      <span className="font-semibold">{formatPrice(deliveryFee)}</span>
                    </div>
                    <div className="border-t-2 border-gray-200 pt-4 flex justify-between text-2xl font-bold">
                      <span className="text-dark">Total</span>
                      <span className="text-primary">{formatPrice(total)}</span>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full text-lg py-6 shadow-lg hover:shadow-xl transition-all"
                    size="lg"
                    disabled={isLoading}
                  >
                    <MessageCircle className="w-5 h-5 mr-2" />
                    {isLoading ? 'Envoi...' : 'Confirmer via WhatsApp'}
                  </Button>

                  <p className="text-xs text-gray-500 mt-4 text-center leading-relaxed">
                    Votre commande sera envoyée via WhatsApp à notre restaurant
                  </p>
                </div>
              </div>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  )
}
