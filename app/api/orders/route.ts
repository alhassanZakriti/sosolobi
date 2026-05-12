import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

export const dynamic = 'force-dynamic'

const orderItemSchema = z.object({
  menuItemId: z.string(),
  quantity: z.number().positive(),
  unitPrice: z.number().positive(),
})

const orderSchema = z.object({
  customerName: z.string().min(2),
  phoneNumber: z.string().optional().nullable(),
  deliveryAddress: z.string().min(5),
  items: z.array(orderItemSchema).min(1),
  totalPrice: z.number().positive(),
  status: z.string().optional(), // Optional status field for WhatsApp orders
})

// Create a new order (POST) - No authentication required (guest orders)
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const validation = orderSchema.safeParse(body)

    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error.errors[0].message },
        { status: 400 }
      )
    }

    const { customerName, phoneNumber, deliveryAddress, items, totalPrice, status } = validation.data

    // Create order with items (anonymous guest order)
    const order = await prisma.order.create({
      data: {
        customerName,
        phoneNumber: phoneNumber || null,
        deliveryAddress,
        totalPrice,
        status: status || 'PENDING', // Use provided status or default to PENDING
        items: {
          create: items.map((item) => ({
            menuItemId: item.menuItemId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
          })),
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

    return NextResponse.json(order, { status: 201 })
  } catch (error) {
    console.error('Error creating order:', error)
    return NextResponse.json(
      { error: 'Failed to create order' },
      { status: 500 }
    )
  }
}

// GET endpoint removed - no customer order history needed
// Managers can view all orders via /api/admin/orders
