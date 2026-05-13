'use client'

export const dynamic = 'force-dynamic'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { LoadingSpinner } from '@/components/ui/loading'
import { formatPrice, formatDate } from '@/lib/utils'
import toast from 'react-hot-toast'
import { ChevronDown } from 'lucide-react'

interface Order {
  id: string
  customerName: string
  phoneNumber: string | null
  totalPrice: number
  status: string
  deliveryAddress: string
  createdAt: string
  items: {
    quantity: number
    menuItem: {
      name: string
    }
  }[]
}

const statusOptions = ['PENDING', 'PREPARING', 'READY', 'DELIVERED', 'CANCELLED']

const statusColors: Record<string, string> = {
  PENDING: 'bg-yellow-100 text-yellow-800 border-yellow-300',
  PREPARING: 'bg-blue-100 text-blue-800 border-blue-300',
  READY: 'bg-purple-100 text-purple-800 border-purple-300',
  DELIVERED: 'bg-green-100 text-green-800 border-green-300',
  CANCELLED: 'bg-red-100 text-red-800 border-red-300',
}

export default function OrdersManagementPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [orders, setOrders] = useState<Order[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [filterStatus, setFilterStatus] = useState<string>('')

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login')
    } else if (status === 'authenticated') {
      if (session?.user.role !== 'MANAGER') {
        router.push('/')
      } else {
        fetchOrders()
      }
    }
  }, [status, session, router])

  const fetchOrders = async () => {
    try {
      const response = await fetch('/api/admin/orders')
      const data = await response.json()
      setOrders(data)
    } catch (error) {
      toast.error('Failed to load orders')
    } finally {
      setIsLoading(false)
    }
  }

  const updateOrderStatus = async (orderId: string, newStatus: string) => {
    try {
      const response = await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })

      if (!response.ok) throw new Error('Failed to update status')

      toast.success('Order status updated!')
      fetchOrders()
    } catch (error) {
      toast.error('Failed to update order status')
    }
  }

  if (status === 'loading' || isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <LoadingSpinner size="lg" />
        </main>
        <Footer />
      </div>
    )
  }

  const filteredOrders = filterStatus
    ? orders.filter((order) => order.status === filterStatus)
    : orders

  const getItemsCount = (order: Order) => {
    return order.items.reduce((sum, item) => sum + item.quantity, 0)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-12 bg-gray-50">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-8">
            <h1 className="text-4xl font-cairo font-bold mb-4 md:mb-0">
              Orders Management
            </h1>

            <div className="flex space-x-2">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">All Orders</option>
                {statusOptions.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Orders Count */}
          <div className="mb-6">
            <p className="text-gray-600">
              Showing {filteredOrders.length} order{filteredOrders.length !== 1 ? 's' : ''}
            </p>
          </div>

          {/* Orders Table/List */}
          <div className="space-y-4">
            {filteredOrders.length === 0 ? (
              <div className="card p-12 text-center">
                <p className="text-gray-500">No orders found</p>
              </div>
            ) : (
              filteredOrders.map((order) => (
                <div key={order.id} className="card p-6">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                    {/* Order Info */}
                    <div className="lg:col-span-3">
                      <Link href={`/orders/${order.id}`}>
                        <h3 className="font-bold text-lg mb-1 hover:text-primary transition-colors cursor-pointer">
                          #{order.id.slice(-6).toUpperCase()}
                        </h3>
                      </Link>
                      <p className="text-sm text-gray-600">
                        {formatDate(order.createdAt)}
                      </p>
                    </div>

                    {/* Customer Info */}
                    <div className="lg:col-span-3">
                      <p className="font-semibold">{order.customerName}</p>
                      {order.phoneNumber && (
                        <p className="text-sm text-gray-600">{order.phoneNumber}</p>
                      )}
                      <p className="text-sm text-gray-600 mt-1">
                        {getItemsCount(order)} item{getItemsCount(order) !== 1 ? 's' : ''}
                      </p>
                    </div>

                    {/* Address */}
                    <div className="lg:col-span-3">
                      <p className="text-sm text-gray-600">
                        {order.deliveryAddress}
                      </p>
                    </div>

                    {/* Status & Price */}
                    <div className="lg:col-span-3 flex flex-col justify-between">
                      <div className="mb-3">
                        <p className="text-2xl font-bold text-primary">
                          {formatPrice(order.totalPrice)}
                        </p>
                      </div>

                      {/* Status Dropdown */}
                      <div className="relative">
                        <select
                          value={order.status}
                          onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                          className={`w-full px-3 py-2 rounded-lg border font-semibold text-sm cursor-pointer appearance-none ${
                            statusColors[order.status]
                          }`}
                        >
                          {statusOptions.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 pointer-events-none" />
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
