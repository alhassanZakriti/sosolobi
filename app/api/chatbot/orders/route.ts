import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { customerName, phoneNumber, deliveryAddress, items, totalPrice, orderType } = body

    // Validate required fields
    if (!customerName || !phoneNumber || !items || items.length === 0 || !totalPrice) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Resolve menu items by name (chatbot sends item names, not IDs)
    const resolvedItems = await Promise.all(
      items.map(async (item: { name: string; quantity: number; price: number }) => {
        const menuItem = await prisma.menuItem.findFirst({ where: { name: item.name } })
        if (!menuItem) {
          throw new Error(`Unknown menu item: ${item.name}`)
        }
        return {
          menuItemId: menuItem.id,
          quantity: item.quantity,
          unitPrice: item.price,
        }
      })
    )

    // Create order in database
    const order = await prisma.order.create({
      data: {
        customerName,
        phoneNumber,
        deliveryAddress: orderType === 'delivery' ? deliveryAddress : 'Pickup',
        totalPrice,
        status: 'PENDING',
        items: {
          create: resolvedItems,
        },
      },
      include: {
        items: {
          include: {
            menuItem: true,
          },
        },
      },
    })

    return NextResponse.json({
      success: true,
      orderId: order.id,
      message: 'Order created successfully',
    })
  } catch (error) {
    console.error('Error creating chatbot order:', error)
    return NextResponse.json(
      { error: 'Failed to create order' },
      { status: 500 }
    )
  }
}
