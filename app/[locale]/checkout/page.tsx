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

  const deliveryFee = 5
  const subtotal = getTotalPrice()
  const total = subtotal + deliveryFee

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-12">
        <div className="container-custom max-w-4xl">
          <h1 className="text-4xl font-cairo font-bold mb-8">Checkout</h1>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Delivery Information */}
              <div className="lg:col-span-2 space-y-6">
                {/* Customer Name */}
                <div className="card p-6">
                  <div className="flex items-center space-x-2 mb-6">
                    <User className="w-6 h-6 text-primary" />
                    <h2 className="text-2xl font-cairo font-bold">
                      Customer Information
                    </h2>
                  </div>

                  <div className="space-y-4">
                    <Input
                      label="Your Name *"
                      placeholder="John Doe"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      required
                    />
                    
                    <Input
                      label="Phone Number (Optional)"
                      placeholder="+31 6 12345678"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      type="tel"
                    />
                  </div>
                </div>

                {/* Delivery Address */}
                <div className="card p-6">
                  <div className="flex items-center space-x-2 mb-6">
                    <MapPin className="w-6 h-6 text-primary" />
                    <h2 className="text-2xl font-cairo font-bold">
                      Delivery Address
                    </h2>
                  </div>

                  <div className="space-y-4">
                    <Input
                      label="Street Address *"
                      placeholder="123 Main Street"
                      value={deliveryAddress.street}
                      onChange={(e) =>
                        setDeliveryAddress({ ...deliveryAddress, street: e.target.value })
                      }
                      required
                    />

                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        label="City *"
                        placeholder="Amsterdam"
                        value={deliveryAddress.city}
                        onChange={(e) =>
                          setDeliveryAddress({ ...deliveryAddress, city: e.target.value })
                        }
                        required
                      />
                      <Input
                        label="Zip Code *"
                        placeholder="1234 AB"
                        value={deliveryAddress.zipCode}
                        onChange={(e) =>
                          setDeliveryAddress({ ...deliveryAddress, zipCode: e.target.value })
                        }
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Delivery Notes (Optional)
                      </label>
                      <textarea
                        placeholder="Ring the doorbell, apartment number, etc."
                        value={deliveryAddress.notes}
                        onChange={(e) =>
                          setDeliveryAddress({ ...deliveryAddress, notes: e.target.value })
                        }
                        rows={3}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <div className="card p-6">
                  <h2 className="text-2xl font-cairo font-bold mb-4">
                    Order Items
                  </h2>
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span className="text-gray-600">
                          {item.quantity}x {item.name}
                        </span>
                        <span className="font-semibold">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="card p-6 sticky top-24">
                  <h2 className="text-2xl font-cairo font-bold mb-6">
                    Order Total
                  </h2>

                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-gray-600">
                      <span>Subtotal</span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Delivery Fee</span>
                      <span>{formatPrice(deliveryFee)}</span>
                    </div>
                    <div className="border-t pt-3 flex justify-between text-xl font-bold">
                      <span>Total</span>
                      <span className="text-primary">{formatPrice(total)}</span>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full"
                    size="lg"
                    disabled={isLoading}
                  >
                    <MessageCircle className="w-5 h-5 mr-2" />
                    {isLoading ? 'Sending...' : 'Confirm & Send via WhatsApp'}
                  </Button>

                  <p className="text-xs text-gray-500 mt-4 text-center">
                    Your order will be sent via WhatsApp to our restaurant manager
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
