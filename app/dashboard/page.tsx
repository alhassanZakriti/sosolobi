'use client'

export const dynamic = 'force-dynamic'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { LoadingSpinner } from '@/components/ui/loading'
import { formatPrice, formatDate } from '@/lib/utils'
import { DollarSign, Package, ShoppingBag, TrendingUp } from 'lucide-react'

interface DashboardStats {
  totalOrders: number
  totalRevenue: number
  ordersByStatus: { status: string; _count: { status: number } }[]
  popularItems: any[]
  recentOrders: any[]
}

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login')
    } else if (status === 'authenticated') {
      if (session?.user.role !== 'MANAGER') {
        router.push('/')
      } else {
        fetchStats()
      }
    }
  }, [status, session, router])

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/admin/stats')
      const data = await response.json()
      setStats(data)
    } catch (error) {
      console.error('Failed to fetch stats:', error)
    } finally {
      setIsLoading(false)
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

  if (!stats) {
    return null
  }

  const statusCounts = (stats.ordersByStatus || []).reduce((acc, item) => {
    acc[item.status] = item._count.status
    return acc
  }, {} as Record<string, number>)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-12 bg-gray-50">
        <div className="container-custom">
          <div className="mb-8">
            <h1 className="text-4xl font-cairo font-bold mb-2">Dashboard</h1>
            <p className="text-gray-600">Welcome back, {session?.user.name}</p>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <Link href="/dashboard/menu">
              <div className="card p-6 hover:shadow-xl transition-shadow cursor-pointer">
                <h3 className="text-xl font-bold mb-2">Manage Menu</h3>
                <p className="text-gray-600">Add, edit, or remove menu items</p>
              </div>
            </Link>
            <Link href="/dashboard/orders">
              <div className="card p-6 hover:shadow-xl transition-shadow cursor-pointer">
                <h3 className="text-xl font-bold mb-2">Manage Orders</h3>
                <p className="text-gray-600">View and update order status</p>
              </div>
            </Link>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="card p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-gray-600">Total Revenue</h3>
                <DollarSign className="w-8 h-8 text-primary" />
              </div>
              <p className="text-3xl font-bold">{formatPrice(stats.totalRevenue)}</p>
            </div>

            <div className="card p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-gray-600">Total Orders</h3>
                <ShoppingBag className="w-8 h-8 text-primary" />
              </div>
              <p className="text-3xl font-bold">{stats.totalOrders}</p>
            </div>

            <div className="card p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-gray-600">Pending Orders</h3>
                <Package className="w-8 h-8 text-yellow-500" />
              </div>
              <p className="text-3xl font-bold">{statusCounts.PENDING || 0}</p>
            </div>

            <div className="card p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-gray-600">In Progress</h3>
                <TrendingUp className="w-8 h-8 text-blue-500" />
              </div>
              <p className="text-3xl font-bold">
                {(statusCounts.PREPARING || 0) + (statusCounts.READY || 0)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Popular Items */}
            <div className="card p-6">
              <h2 className="text-2xl font-cairo font-bold mb-6">Popular Items</h2>
              <div className="space-y-4">
                {(stats.popularItems || []).map((item) => (
                  <div key={item.id} className="flex justify-between items-center pb-4 border-b last:border-0">
                    <div>
                      <h3 className="font-bold">{item.name}</h3>
                      <p className="text-sm text-gray-600">
                        {item.totalQuantity} sold
                      </p>
                    </div>
                    <span className="text-primary font-bold">
                      {formatPrice(item.price)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Orders */}
            <div className="card p-6">
              <h2 className="text-2xl font-cairo font-bold mb-6">Recent Orders</h2>
              <div className="space-y-4">
                {(stats.recentOrders || []).map((order) => (
                  <Link key={order.id} href={`/orders/${order.id}`}>
                    <div className="flex justify-between items-center pb-4 border-b last:border-0 hover:bg-gray-50 -mx-6 px-6 py-2 transition-colors cursor-pointer">
                      <div>
                        <h3 className="font-bold">
                          #{order.id.slice(-6).toUpperCase()}
                        </h3>
                        <p className="text-sm text-gray-600">{order.customerName}</p>
                        <p className="text-xs text-gray-500">
                          {formatDate(order.createdAt)}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-primary font-bold">
                          {formatPrice(order.totalPrice)}
                        </span>
                        <p className="text-sm text-gray-600">{order.status}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
