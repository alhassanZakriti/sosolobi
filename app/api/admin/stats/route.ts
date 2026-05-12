import { NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const session = await getSession()

    if (!session?.user || session.user.role !== 'MANAGER') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Total orders
    const totalOrders = await prisma.order.count()

    // Total revenue
    const orders = await prisma.order.findMany({
      where: {
        status: {
          not: 'CANCELLED',
        },
      },
      select: {
        totalPrice: true,
      },
    })
    const totalRevenue = orders.reduce((sum: number, order: any) => sum + order.totalPrice, 0)

    // Orders by status
    const ordersByStatus = await prisma.order.groupBy({
      by: ['status'],
      _count: {
        status: true,
      },
    })

    // Popular items
    const popularItems = await prisma.orderItem.groupBy({
      by: ['menuItemId'],
      _count: {
        menuItemId: true,
      },
      _sum: {
        quantity: true,
      },
      orderBy: {
        _sum: {
          quantity: 'desc',
        },
      },
      take: 5,
    })

    const popularItemsWithDetails = await Promise.all(
      popularItems.map(async (item: any) => {
        const menuItem = await prisma.menuItem.findUnique({
          where: { id: item.menuItemId },
        })
        return {
          ...menuItem,
          orderCount: item._count.menuItemId,
          totalQuantity: item._sum.quantity,
        }
      })
    )

    // Recent orders
    const recentOrders = await prisma.order.findMany({
      take: 5,
      orderBy: {
        createdAt: 'desc',
      },
      select: {
        id: true,
        customerName: true,
        totalPrice: true,
        status: true,
        createdAt: true,
      },
    })

    return NextResponse.json({
      totalOrders,
      totalRevenue,
      ordersByStatus,
      popularItems: popularItemsWithDetails,
      recentOrders,
    })
  } catch (error) {
    console.error('Error fetching stats:', error)
    return NextResponse.json(
      { error: 'Failed to fetch statistics' },
      { status: 500 }
    )
  }
}
