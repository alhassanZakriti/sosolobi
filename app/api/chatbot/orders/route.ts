import { NextResponse } from 'next/server'
import {prisma} from '@/lib/prisma'
import { sendOrderViaWhatsApp } from '@/lib/whatsapp'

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

    // Create order in database
    const order = await prisma.order.create({
      data: {
        customerName,
        phoneNumber,
        deliveryAddress: orderType === 'delivery' ? deliveryAddress : 'Pickup',
        totalPrice,
        status: 'PENDING',
        orderItems: {
          create: items.map((item: any) => ({
            quantity: item.quantity,
            price: item.price,
            menuItem: {
              connectOrCreate: {
                where: { name: item.name },
                create: {
                  name: item.name,
                  price: item.price,
                  category: 'ROTI', // Default category, adjust as needed
                  available: true,
                },
              },
            },
          })),
        },
      },
      include: {
        orderItems: {
          include: {
            menuItem: true,
          },
        },
      },
    })

    // Prepare WhatsApp message
    const orderTypeOne = deliveryAddress === 'Pickup' ? 'Pickup' : 'Delivery'
    let message = `🌿 *New Order from Suriname Kitchen Chatbot* 🌿\n\n`
    message += `*Order #${order.id}*\n\n`
    message += `👤 Customer: ${customerName}\n`
    message += `📞 Phone: ${phoneNumber}\n`
    message += `📦 Type: ${orderTypeOne}\n`
    
    if (orderTypeOne === 'Delivery') {
      message += `📍 Address: ${deliveryAddress}\n`
    }
    
    message += `\n*Order Items:*\n`
    items.forEach((item: any) => {
      message += `• ${item.name} x${item.quantity} — ${item.price * item.quantity} DH\n`
    })
    
    message += `\n*Total: ${totalPrice} DH*\n\n`
    message += `Please confirm this order.`

    // Send WhatsApp confirmation to restaurant
    await sendOrderViaWhatsApp(phoneNumber, message)

    // Send confirmation to customer
    const customerMessage = `🎉 Thank you for your order!\n\nYour order #${order.id} has been received.\n\nTotal: ${totalPrice} DH\n\nWe will contact you shortly to confirm.`
    await sendOrderViaWhatsApp(phoneNumber, customerMessage)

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
