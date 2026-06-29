'use client'

import { useState, useRef, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { X, MessageCircle, Send, Check, Minus, Plus } from 'lucide-react'
import { formatPrice } from '@/lib/utils'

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

interface MenuItemDef {
  id: string
  name: string
  price: number
  description: string
}

type OrderType = 'pickup' | 'delivery' | null
type ConversationStep =
  | 'greeting'
  | 'orderType'
  | 'itemSelection'
  | 'fullMenu'
  | 'contactDetails'
  | 'complete'

interface OrderItem {
  id: string
  name: string
  price: number
  quantity: number
}

interface CustomerInfo {
  name: string
  phone: string
  address?: string
}

const MENU_CATEGORIES: { key: string; labelKey: string; items: MenuItemDef[] }[] = [
  {
    key: 'category-a',
    labelKey: 'category_roti',
    items: [
      { id: 'roti-kip', name: 'Roti Kip (Roti Chicken)', price: 85, description: 'Surinamese flatbread with spiced chicken, potatoes, and long beans' },
      { id: 'roti-lam', name: 'Roti Lam (Roti Lamb)', price: 110, description: 'Surinamese flatbread with tender spiced lamb, potatoes, and long beans' },
      { id: 'roti-veg', name: 'Roti Vegetarisch (Vegetarian Roti)', price: 75, description: 'Surinamese flatbread with spiced potatoes, long beans, and tempeh or pumpkin' },
    ],
  },
  {
    key: 'category-b',
    labelKey: 'category_rice_noodles',
    items: [
      { id: 'nasi-goreng', name: 'Surinaamse Nasi Goreng (Surinamese Fried Rice)', price: 80, description: 'Fragrant stir-fried rice with Surinamese spices and marinated chicken' },
      { id: 'bami', name: 'Surinaamse Bami (Surinamese Fried Noodles)', price: 80, description: 'Indonesian-style stir-fried noodles with a Surinamese twist and marinated chicken' },
      { id: 'pom', name: 'Pom met Rijst (Pom with Rice)', price: 95, description: 'Oven-baked celebration dish made from tayer root and chicken, served with white rice' },
      { id: 'moksi-meti', name: 'Moksi Meti (Mixed Meat Rice)', price: 105, description: 'White rice or fried rice topped with roasted meats and crispy chicken' },
    ],
  },
  {
    key: 'category-c',
    labelKey: 'category_sides',
    items: [
      { id: 'bara', name: 'Bara', price: 30, description: 'Savory fried Surinamese-Indian doughnut made from split peas and spinach, served with spicy chutney' },
      { id: 'broodjes', name: 'Surinaamse Broodjes (Surinamese Sandwiches)', price: 45, description: 'Soft buns filled with Pom, Curry Chicken (Kip Kerrie), or Salted Cod (Bakkeljauw)' },
      { id: 'bakabana', name: 'Bakabana', price: 35, description: 'Fried plantain fritter served with a sweet and savory peanut sauce' },
    ],
  },
]

const ALL_ITEMS = MENU_CATEGORIES.flatMap((c) => c.items)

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
  const [showMenuPanel, setShowMenuPanel] = useState(false)

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, showMenuPanel, selectedItems])

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      sendGreeting()
    }
  }, [isOpen])

  const getTotalPrice = () =>
    selectedItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const getTotalItemCount = () =>
    selectedItems.reduce((sum, item) => sum + item.quantity, 0)

  const addMessage = (text: string, sender: 'user' | 'bot', buttons?: ButtonOption[]) => {
    const newMessage: Message = {
      id: `${Date.now()}-${Math.random()}`,
      text,
      sender,
      timestamp: new Date(),
      buttons,
    }
    setMessages((prev) => [...prev, newMessage])
  }

  const sendGreeting = () => {
    addMessage(t('greeting'), 'bot', [
      { label: t('pickup'), value: 'pickup' },
      { label: t('delivery'), value: 'delivery' },
    ])
    setCurrentStep('orderType')
  }

  const showPopularOptions = () => {
    addMessage(t('item_selection'), 'bot', [
      { label: t('roti_chicken'), value: 'roti-kip', price: 85 },
      { label: t('nasi_goreng'), value: 'nasi-goreng', price: 80 },
      { label: t('bara'), value: 'bara', price: 30 },
      { label: t('view_full_menu'), value: 'view-menu' },
    ])
    setCurrentStep('itemSelection')
  }

  const handleOrderTypeSelection = (type: 'pickup' | 'delivery') => {
    setOrderType(type)
    addMessage(type === 'pickup' ? t('pickup') : t('delivery'), 'user')
    showPopularOptions()
  }

  const openFullMenu = () => {
    setShowMenuPanel(true)
    setCurrentStep('fullMenu')
    addMessage(t('full_menu_prompt'), 'bot')
  }

  const addItemToOrder = (item: MenuItemDef) => {
    setSelectedItems((prev) => {
      const existing = prev.find((i) => i.id === item.id)
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        )
      }
      return [...prev, { id: item.id, name: item.name, price: item.price, quantity: 1 }]
    })
  }

  const removeItemFromOrder = (itemId: string) => {
    setSelectedItems((prev) => {
      const existing = prev.find((i) => i.id === itemId)
      if (!existing) return prev
      if (existing.quantity <= 1) {
        return prev.filter((i) => i.id !== itemId)
      }
      return prev.map((i) =>
        i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i
      )
    })
  }

  const getItemQuantity = (itemId: string) =>
    selectedItems.find((i) => i.id === itemId)?.quantity ?? 0

  const handlePopularItemSelect = (value: string, label: string) => {
    const item = ALL_ITEMS.find((i) => i.id === value)
    if (!item) return

    addMessage(label, 'user')
    addItemToOrder(item)

    addMessage(t('item_added', { name: item.name }), 'bot', [
      { label: t('view_full_menu'), value: 'view-menu' },
      { label: t('add_more'), value: 'add-more' },
      { label: t('continue_checkout'), value: 'continue-checkout' },
    ])
    setCurrentStep('itemSelection')
  }

  const proceedToCheckout = () => {
    if (selectedItems.length === 0) {
      addMessage(t('no_items_selected'), 'bot', [
        { label: t('view_full_menu'), value: 'view-menu' },
      ])
      return
    }

    setShowMenuPanel(false)

    const summary = selectedItems
      .map((item) => `• ${item.name} x${item.quantity} — ${formatPrice(item.price * item.quantity)}`)
      .join('\n')

    addMessage(
      `${t('order_summary')}\n${summary}\n${t('total', { total: formatPrice(getTotalPrice()) })}`,
      'bot'
    )

    const contactMsg =
      orderType === 'delivery' ? t('contact_details_delivery') : t('contact_details')
    addMessage(contactMsg, 'bot')
    setCurrentStep('contactDetails')
    setWaitingForInput('name')
    addMessage(t('ask_name'), 'bot')
  }

  const handleButtonClick = (value: string, label: string) => {
    if (currentStep === 'orderType') {
      handleOrderTypeSelection(value as 'pickup' | 'delivery')
      return
    }

    if (value === 'view-menu') {
      addMessage(label, 'user')
      openFullMenu()
      return
    }

    if (value === 'add-more') {
      addMessage(label, 'user')
      openFullMenu()
      return
    }

    if (value === 'continue-checkout') {
      addMessage(label, 'user')
      proceedToCheckout()
      return
    }

    if (currentStep === 'itemSelection' || currentStep === 'fullMenu') {
      const item = ALL_ITEMS.find((i) => i.id === value)
      if (item) {
        handlePopularItemSelect(value, label)
      }
    }
  }

  const handleSend = () => {
    if (!inputValue.trim()) return

    const text = inputValue.trim()
    addMessage(text, 'user')

    if (waitingForInput === 'name') {
      setCustomerInfo((prev) => ({ ...prev, name: text }))
      setWaitingForInput('phone')
      addMessage(t('ask_phone'), 'bot')
    } else if (waitingForInput === 'phone') {
      const updated = { ...customerInfo, phone: text }
      setCustomerInfo(updated)

      if (orderType === 'delivery') {
        setWaitingForInput('address')
        addMessage(t('ask_address'), 'bot')
      } else {
        finishOrder(updated)
      }
    } else if (waitingForInput === 'address') {
      const updated = { ...customerInfo, address: text }
      setCustomerInfo(updated)
      finishOrder(updated)
    } else if (currentStep === 'itemSelection' || currentStep === 'fullMenu') {
      const matched = ALL_ITEMS.find(
        (item) =>
          item.name.toLowerCase().includes(text.toLowerCase()) ||
          item.id.replace('-', ' ').includes(text.toLowerCase())
      )
      if (matched) {
        addItemToOrder(matched)
        addMessage(t('item_added', { name: matched.name }), 'bot', [
          { label: t('view_full_menu'), value: 'view-menu' },
          { label: t('add_more'), value: 'add-more' },
          { label: t('continue_checkout'), value: 'continue-checkout' },
        ])
      } else {
        addMessage(t('not_found'), 'bot', [
          { label: t('view_full_menu'), value: 'view-menu' },
        ])
      }
    }

    setInputValue('')
  }

  const finishOrder = async (info: CustomerInfo) => {
    setWaitingForInput(null)
    setCurrentStep('complete')

    try {
      await fetch('/api/chatbot/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: info.name,
          phoneNumber: info.phone,
          deliveryAddress: info.address,
          orderType,
          items: selectedItems.map((item) => ({
            name: item.name,
            quantity: item.quantity,
            price: item.price,
          })),
          totalPrice: getTotalPrice(),
        }),
      })
      addMessage(t('order_received'), 'bot')
      addMessage(t('confirmation_sent'), 'bot')
    } catch {
      addMessage(t('thank_you'), 'bot')
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 bg-primary text-white p-4 rounded-full shadow-lg hover:bg-primary/90 transition-all"
        aria-label={t('open_chat')}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>

      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-96 max-w-[calc(100vw-3rem)] h-[600px] max-h-[calc(100vh-8rem)] bg-white dark:bg-gray-800 rounded-lg shadow-2xl flex flex-col">
          <div className="bg-primary text-white p-4 rounded-t-lg shrink-0">
            <h3 className="font-bold text-lg">{t('title')}</h3>
            <p className="text-sm opacity-90">{t('subtitle')}</p>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] ${
                    message.sender === 'user'
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                  } rounded-lg p-3`}
                >
                  <p className="text-sm whitespace-pre-line">{message.text}</p>
                  {message.buttons && message.buttons.length > 0 && (
                    <div className="flex flex-col gap-2 mt-3">
                      {message.buttons.map((button, index) => (
                        <button
                          key={index}
                          onClick={() => handleButtonClick(button.value, button.label)}
                          className="bg-white dark:bg-gray-600 text-gray-900 dark:text-white px-4 py-2 rounded hover:bg-gray-50 dark:hover:bg-gray-500 transition-colors text-sm text-left"
                        >
                          {button.label}
                          {button.price != null && (
                            <span className="ml-2 font-bold">{formatPrice(button.price)}</span>
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {showMenuPanel && (
              <div className="border dark:border-gray-600 rounded-lg overflow-hidden">
                <div className="bg-gray-50 dark:bg-gray-700 px-3 py-2 border-b dark:border-gray-600">
                  <p className="text-xs font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wide">
                    {t('full_menu_title')}
                  </p>
                </div>

                <div className="max-h-64 overflow-y-auto">
                  {MENU_CATEGORIES.map((category) => (
                    <div key={category.key}>
                      <div className="px-3 py-2 bg-primary/10 border-b dark:border-gray-600">
                        <p className="text-xs font-bold text-primary">
                          {t(category.labelKey)}
                        </p>
                      </div>
                      <div className="divide-y dark:divide-gray-600">
                        {category.items.map((item) => {
                          const qty = getItemQuantity(item.id)
                          const isSelected = qty > 0
                          return (
                            <div
                              key={item.id}
                              className={`px-3 py-2 flex items-center gap-2 ${
                                isSelected ? 'bg-primary/5' : ''
                              }`}
                            >
                              <button
                                onClick={() => addItemToOrder(item)}
                                className="flex-1 text-left min-w-0"
                              >
                                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                                  {item.name}
                                </p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                  {formatPrice(item.price)}
                                </p>
                              </button>

                              {isSelected ? (
                                <div className="flex items-center gap-1 shrink-0">
                                  <button
                                    onClick={() => removeItemFromOrder(item.id)}
                                    className="w-7 h-7 flex items-center justify-center rounded bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500"
                                    aria-label="Decrease quantity"
                                  >
                                    <Minus className="w-3 h-3" />
                                  </button>
                                  <span className="w-6 text-center text-sm font-bold">{qty}</span>
                                  <button
                                    onClick={() => addItemToOrder(item)}
                                    className="w-7 h-7 flex items-center justify-center rounded bg-primary text-white hover:bg-primary/90"
                                    aria-label="Increase quantity"
                                  >
                                    <Plus className="w-3 h-3" />
                                  </button>
                                </div>
                              ) : (
                                <button
                                  onClick={() => addItemToOrder(item)}
                                  className="shrink-0 w-7 h-7 flex items-center justify-center rounded border-2 border-primary text-primary hover:bg-primary hover:text-white transition-colors"
                                  aria-label={`Add ${item.name}`}
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              )}

                              {isSelected && (
                                <Check className="w-4 h-4 text-primary shrink-0" />
                              )}
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-3 border-t dark:border-gray-600 bg-gray-50 dark:bg-gray-700 space-y-2">
                  {selectedItems.length > 0 && (
                    <p className="text-xs text-gray-600 dark:text-gray-300">
                      {t('selected_count', {
                        count: getTotalItemCount(),
                        total: formatPrice(getTotalPrice()),
                      })}
                    </p>
                  )}
                  <button
                    onClick={proceedToCheckout}
                    disabled={selectedItems.length === 0}
                    className="w-full bg-primary text-white py-2 px-4 rounded-lg text-sm font-bold hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {selectedItems.length > 0
                      ? t('done_selecting', {
                          count: getTotalItemCount(),
                          total: formatPrice(getTotalPrice()),
                        })
                      : t('no_items_selected')}
                  </button>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <div className="border-t dark:border-gray-700 p-4 shrink-0">
            <div className="flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={t('type_message')}
                className="flex-1 px-4 py-2 border dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:text-white text-sm"
              />
              <button
                onClick={handleSend}
                className="bg-primary text-white p-2 rounded-lg hover:bg-primary/90 transition-colors"
                aria-label="Send message"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
