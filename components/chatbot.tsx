'use client'

import { useState, useRef, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { X, MessageCircle, Send } from 'lucide-react'

interface Message {
  id: string
  text: string
  sender: 'user' | 'bot'
  timestamp: Date
  buttons?: ButtonOption[]
}

interface ButtonOption {
  label: string
  value: string
  price?: number
}

type OrderType = 'pickup' | 'delivery' | null
type ConversationStep = 'greeting' | 'orderType' | 'itemSelection' | 'upsell' | 'contactDetails' | 'confirmation' | 'complete'

interface OrderItem {
  name: string
  price: number
  quantity: number
}

interface CustomerInfo {
  name: string
  phone: string
  address?: string
}

const MENU_ITEMS = {
  'category-a': [
    { id: 'roti-kip', name: 'Roti Kip (Roti Chicken)', price: 85, description: 'Surinamese flatbread with spiced chicken, potatoes, and long beans' },
    { id: 'roti-lam', name: 'Roti Lam (Roti Lamb)', price: 110, description: 'Surinamese flatbread with tender spiced lamb, potatoes, and long beans' },
    { id: 'roti-veg', name: 'Roti Vegetarisch (Vegetarian Roti)', price: 75, description: 'Surinamese flatbread with spiced potatoes, long beans, and tempeh or pumpkin' },
  ],
  'category-b': [
    { id: 'nasi-goreng', name: 'Surinaamse Nasi Goreng (Surinamese Fried Rice)', price: 80, description: 'Fragrant stir-fried rice with Surinamese spices and marinated chicken' },
    { id: 'bami', name: 'Surinaamse Bami (Surinamese Fried Noodles)', price: 80, description: 'Indonesian-style stir-fried noodles with a Surinamese twist and marinated chicken' },
    { id: 'pom', name: 'Pom met Rijst (Pom with Rice)', price: 95, description: 'Oven-baked celebration dish made from tayer root and chicken, served with white rice' },
    { id: 'moksi-meti', name: 'Moksi Meti (Mixed Meat Rice)', price: 105, description: 'White rice or fried rice topped with roasted meats and crispy chicken' },
  ],
  'category-c': [
    { id: 'bara', name: 'Bara', price: 30, description: 'Savory fried Surinamese-Indian doughnut made from split peas and spinach, served with spicy chutney' },
    { id: 'broodjes', name: 'Surinaamse Broodjes (Surinamese Sandwiches)', price: 45, description: 'Soft buns filled with Pom, Curry Chicken (Kip Kerrie), or Salted Cod (Bakkeljauw)' },
    { id: 'bakabana', name: 'Bakabana', price: 35, description: 'Fried plantain fritter served with a sweet and savory peanut sauce' },
  ],
}

const ALL_ITEMS = [...MENU_ITEMS['category-a'], ...MENU_ITEMS['category-b'], ...MENU_ITEMS['category-c']]

export default function Chatbot() {
  const t = useTranslations('chatbot')
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState('')
  const [currentStep, setCurrentStep] = useState<ConversationStep>('greeting')
  const [orderType, setOrderType] = useState<OrderType>(null)
  const [selectedItems, setSelectedItems] = useState<OrderItem[]>([])
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({ name: '', phone: '', address: '' })
  const [waitingForInput, setWaitingForInput] = useState<'name' | 'phone' | 'address' | null>(null)
  
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Initial greeting
      sendGreeting()
    }
  }, [isOpen])

  const addMessage = (text: string, sender: 'user' | 'bot', buttons?: ButtonOption[]) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      sender,
      timestamp: new Date(),
      buttons,
    }
    setMessages(prev => [...prev, newMessage])
  }

  const sendGreeting = () => {
    const greeting = t('greeting')
    addMessage(greeting, 'bot', [
      { label: t('pickup'), value: 'pickup' },
      { label: t('delivery'), value: 'delivery' },
    ])
    setCurrentStep('orderType')
  }

  const handleOrderTypeSelection = (type: 'pickup' | 'delivery') => {
    setOrderType(type)
    addMessage(type === 'pickup' ? t('pickup') : t('delivery'), 'user')
    
    const response = t('item_selection')
    const buttons: ButtonOption[] = [
      { label: t('roti_chicken'), value: 'roti-kip', price: 85 },
      { label: t('nasi_goreng'), value: 'nasi-goreng', price: 80 },
      { label: t('bara'), value: 'bara', price: 30 },
      { label: t('view_full_menu'), value: 'view-menu' },
    ]
    
    addMessage(response, 'bot', buttons)
    setCurrentStep('itemSelection')
  }

  const handleItemSelection = (itemId: string) => {
    if (itemId === 'view-menu') {
      showFullMenu()
      return
    }

    const item = ALL_ITEMS.find(i => i.id === itemId)
    if (!item) return

    addMessage(`${item.name} – ${item.price} DH`, 'user')
    
    setSelectedItems(prev => {
      const existing = prev.find(i => i.name === item.name)
      if (existing) {
        return prev.map(i => i.name === item.name ? { ...i, quantity: i.quantity + 1 } : i)
      }
      return [...prev, { name: item.name, price: item.price, quantity: 1 }]
    })

    const response = t('excellent_choice')
    const buttons: ButtonOption[] = [
      { label: t('add_bakabana'), value: 'add-bakabana' },
      { label: t('no_thanks'), value: 'no-upsell' },
    ]
    
    addMessage(response, 'bot', buttons)
    setCurrentStep('upsell')
  }

  const showFullMenu = () => {
    addMessage(t('view_full_menu'), 'user')
    
    let menuText = t('view_full_menu') + "\n\n"
    menuText += "**Category A — Roti Dishes**\n"
    MENU_ITEMS['category-a'].forEach(item => {
      menuText += `• ${item.name} — ${item.price} DH\n  _${item.description}_\n\n`
    })
    
    menuText += "\n**Category B — Rice & Noodle Dishes**\n"
    MENU_ITEMS['category-b'].forEach(item => {
      menuText += `• ${item.name} — ${item.price} DH\n  _${item.description}_\n\n`
    })
    
    menuText += "\n**Category C — Sides & Snacks**\n"
    MENU_ITEMS['category-c'].forEach(item => {
      menuText += `• ${item.name} — ${item.price} DH\n  _${item.description}_\n\n`
    })

    addMessage(menuText, 'bot')
    
    // Add quick selection buttons
    setTimeout(() => {
      addMessage(t('which_order'), 'bot', [
        { label: t('roti_chicken'), value: 'roti-kip' },
        { label: t('nasi_goreng'), value: 'nasi-goreng' },
        { label: 'Pom – 95 DH', value: 'pom' },
        { label: t('bara'), value: 'bara' },
      ])
    }, 500)
  }

  const handleUpsell = (choice: string) => {
    if (choice === 'add-bakabana') {
      addMessage(t('add_bakabana'), 'user')
      const bakabana = ALL_ITEMS.find(i => i.id === 'bakabana')
      if (bakabana) {
        setSelectedItems(prev => [...prev, { name: bakabana.name, price: bakabana.price, quantity: 1 }])
      }
    } else {
      addMessage(t('no_thanks'), 'user')
    }

    proceedToContactDetails()
  }

  const proceedToContactDetails = () => {
    const addressRequired = orderType === 'delivery'
    const response = addressRequired
      ? t('contact_details_delivery')
      : t('contact_details')
    
    addMessage(response, 'bot')
    addMessage(t('ask_name'), 'bot')
    setCurrentStep('contactDetails')
    setWaitingForInput('name')
  }

  const handleContactInfo = (value: string) => {
    if (waitingForInput === 'name') {
      setCustomerInfo(prev => ({ ...prev, name: value }))
      addMessage(value, 'user')
      addMessage(t('ask_phone'), 'bot')
      setWaitingForInput('phone')
    } else if (waitingForInput === 'phone') {
      setCustomerInfo(prev => ({ ...prev, phone: value }))
      addMessage(value, 'user')
      
      if (orderType === 'delivery') {
        addMessage(t('ask_address'), 'bot')
        setWaitingForInput('address')
      } else {
        setWaitingForInput(null)
        showOrderConfirmation()
      }
    } else if (waitingForInput === 'address') {
      setCustomerInfo(prev => ({ ...prev, address: value }))
      addMessage(value, 'user')
      setWaitingForInput(null)
      showOrderConfirmation()
    }
  }

  const showOrderConfirmation = () => {
    const total = selectedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    
    let confirmText = t('order_received') + "\n\n"
    confirmText += t('order_summary') + "\n"
    selectedItems.forEach(item => {
      confirmText += `• ${item.name} x${item.quantity} — ${item.price * item.quantity} DH\n`
    })
    confirmText += `\n${t('total', { total })}\n\n`
    confirmText += `📞 ${customerInfo.phone}\n`
    if (orderType === 'delivery' && customerInfo.address) {
      confirmText += `📍 ${customerInfo.address}\n`
    }
    confirmText += `\n${t('confirmation_sent')}`
    
    addMessage(confirmText, 'bot')
    setCurrentStep('complete')

    // Here you would send the order to your backend
    submitOrder(total)
  }

  const submitOrder = async (total: number) => {
    const orderData = {
      customerName: customerInfo.name,
      phoneNumber: customerInfo.phone,
      deliveryAddress: orderType === 'delivery' ? customerInfo.address : 'Pickup',
      orderType: orderType,
      items: selectedItems,
      totalPrice: total,
    }
    
    try {
      const response = await fetch('/api/chatbot/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      })
      
      const result = await response.json()
      
      if (response.ok) {
        console.log('Order submitted successfully:', result)
      } else {
        console.error('Error submitting order:', result.error)
      }
    } catch (error) {
      console.error('Failed to submit order:', error)
    }
  }

  const handleSend = () => {
    if (!inputValue.trim()) return

    const message = inputValue.trim()
    setInputValue('')

    if (waitingForInput) {
      handleContactInfo(message)
      return
    }

    addMessage(message, 'user')

    // Simple intent matching
    if (currentStep === 'itemSelection') {
      const lowerMessage = message.toLowerCase()
      const matchedItem = ALL_ITEMS.find(item => 
        item.name.toLowerCase().includes(lowerMessage) ||
        lowerMessage.includes(item.id.replace('-', ' '))
      )
      
      if (matchedItem) {
        handleItemSelection(matchedItem.id)
      } else {
        addMessage(t('not_found'), 'bot', [
          { label: t('view_full_menu'), value: 'view-menu' },
        ])
      }
    } else {
      addMessage(t('not_understand'), 'bot')
      setTimeout(() => sendGreeting(), 1000)
    }
  }

  const handleButtonClick = (value: string) => {
    if (currentStep === 'orderType') {
      handleOrderTypeSelection(value as 'pickup' | 'delivery')
    } else if (currentStep === 'itemSelection') {
      handleItemSelection(value)
    } else if (currentStep === 'upsell') {
      handleUpsell(value)
    }
  }

  const formatMessageText = (text: string) => {
    // Simple markdown-like formatting
    return text
      .split('\n')
      .map((line, i) => {
        if (line.startsWith('**') && line.endsWith('**')) {
          return <strong key={i}>{line.slice(2, -2)}</strong>
        }
        if (line.startsWith('• ')) {
          return <li key={i} className="ml-4">{line.slice(2)}</li>
        }
        if (line.startsWith('_') && line.endsWith('_')) {
          return <em key={i} className="text-xs text-gray-600">{line.slice(1, -1)}</em>
        }
        return <span key={i}>{line}</span>
      })
      .reduce((acc, curr, i) => {
        if (i > 0) acc.push(<br key={`br-${i}`} />)
        acc.push(curr)
        return acc
      }, [] as React.ReactNode[])
  }

  return (
    <>
      {/* Floating Chat Button - Strong Red per Client Spec */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 text-white rounded-full p-4 shadow-lg transition-all duration-300 hover:scale-110"
        style={{backgroundColor: '#E50914'}}
        aria-label="Open chat"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {/* Chat Window - White with Black Text per Client Spec */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-96 h-[600px] bg-white rounded-lg shadow-2xl flex flex-col overflow-hidden border-2" style={{borderColor: '#1A1A1A'}}>
          {/* Header - Strong Red Background */}
          <div className="text-white p-4 flex items-center justify-between" style={{backgroundColor: '#E50914'}}>
            <div>
              <h3 className="font-bold text-lg">{t('assistant_name')} 🌿</h3>
              <p className="text-xs opacity-90">{t('assistant_tagline')}</p>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 rounded-full p-1">
              <X size={20} />
            </button>
          </div>

          {/* Messages - Clean White Background */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg px-4 py-2 ${
                    message.sender === 'user'
                      ? 'text-white rounded-br-none'
                      : 'bg-gray-50 rounded-bl-none shadow-sm'
                  }`}
                  style={message.sender === 'user' ? {backgroundColor: '#E50914', color: '#FFFFFF'} : {color: '#1A1A1A'}}
                >
                  <div className="text-sm whitespace-pre-wrap">
                    {formatMessageText(message.text)}
                  </div>
                  {message.buttons && message.buttons.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {message.buttons.map((button, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleButtonClick(button.value)}
                          className="w-full text-left hover:shadow-md border rounded-lg px-3 py-2 text-sm transition-all font-bold"
                          style={{backgroundColor: '#FFFFFF', color: '#1A1A1A', borderColor: '#E50914'}}
                        >
                          {button.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input - Clean White with Red Accent */}
          <div className="border-t-2 p-4 bg-white" style={{borderColor: '#E50914'}}>
            <div className="flex items-center space-x-2">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder={t('type_message')}
                className="flex-1 border-2 rounded-full px-4 py-2 focus:outline-none focus:ring-2 text-sm"
                style={{borderColor: '#1A1A1A', color: '#1A1A1A'}}
              />
              <button
                onClick={handleSend}
                className="text-white rounded-full p-2 transition-colors hover:opacity-90"
                style={{backgroundColor: '#E50914'}}
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
