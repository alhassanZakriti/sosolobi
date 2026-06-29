import { CartItem } from '@/store/cart'
import { formatPrice } from '@/lib/utils'

export interface WhatsAppOrderData {
  customerName: string
  deliveryAddress: string
  phoneNumber?: string
  items: CartItem[]
  totalPrice: number
}

type Locale = 'en' | 'fr' | 'nl'

const translations = {
  en: {
    newOrder: 'New Order - SosoLobi',
    customer: 'Customer',
    phone: 'Phone',
    deliveryAddress: 'Delivery Address',
    orderDetails: 'Order Details',
    totalItems: 'Total Items',
    totalPrice: 'Total Price',
    orderTime: 'Order Time',
    thanks: 'Thank you for choosing SosoLobi! 🙏❤️'
  },
  fr: {
    newOrder: 'Nouvelle Commande - SosoLobi',
    customer: 'Client',
    phone: 'Téléphone',
    deliveryAddress: 'Adresse de Livraison',
    orderDetails: 'Détails de la Commande',
    totalItems: 'Total Articles',
    totalPrice: 'Prix Total',
    orderTime: 'Heure de Commande',
    thanks: 'Merci d\'avoir choisi SosoLobi! 🙏❤️'
  },
  nl: {
    newOrder: 'Nieuwe Bestelling - SosoLobi',
    customer: 'Klant',
    phone: 'Telefoon',
    deliveryAddress: 'Bezorgadres',
    orderDetails: 'Bestelling Details',
    totalItems: 'Totaal Items',
    totalPrice: 'Totaalprijs',
    orderTime: 'Besteltijd',
    thanks: 'Bedankt voor het kiezen van SosoLobi! 🙏❤️'
  }
}

/**
 * Sends an order via WhatsApp to the restaurant manager
 * @param order - The order data to send
 * @param locale - The locale for the message (en, fr, nl)
 * @returns void - Opens WhatsApp in a new tab
 */
export const sendOrderViaWhatsApp = (order: WhatsAppOrderData, locale: Locale = 'en'): void => {
  // Get WhatsApp phone number from environment variable
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_PHONE || '212665918441'
  const t = translations[locale]

  // Calculate total items
  const totalItems = order.items.reduce((acc, item) => acc + item.quantity, 0)

  // Format order items
  const orderItems = order.items
    .map(
      (item) =>
        `• ${item.quantity}x ${item.name} — ${formatPrice(item.price * item.quantity)}`
    )
    .join('\n')

  // Build the formatted message
  const message = `
🍽️ *${t.newOrder}*
──────────────────────
👤 *${t.customer}:* ${order.customerName}${order.phoneNumber ? `\n📞 *${t.phone}:* ${order.phoneNumber}` : ''}
📍 *${t.deliveryAddress}:* ${order.deliveryAddress}

📋 *${t.orderDetails}:*
${orderItems}
──────────────────────
🛒 *${t.totalItems}:* ${totalItems}
💰 *${t.totalPrice}:* ${formatPrice(order.totalPrice)}
──────────────────────
⏰ *${t.orderTime}:* ${new Date().toLocaleString(locale === 'en' ? 'en-GB' : locale === 'fr' ? 'fr-FR' : 'nl-NL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })}

${t.thanks}
  `.trim()

  // Encode the message for URL
  const encodedMessage = encodeURIComponent(message)

  // Build WhatsApp URL
  const whatsappUrl = `https://wa.me/${phone}?text=${encodedMessage}`

  // Open WhatsApp in a new tab
  window.open(whatsappUrl, '_blank')
}
