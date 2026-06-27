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

  const handleButtonClick = (value: string, label: string) => {
    if (currentStep === 'orderType') {
      handleOrderTypeSelection(value as 'pickup' | 'delivery')
    } else if (currentStep === 'itemSelection') {
      addMessage(label, 'user')
      addMessage(t('order_confirmation'), 'bot')
      setCurrentStep('contactDetails')
      setWaitingForInput('name')
      addMessage(t('ask_name'), 'bot')
    }
  }

  const handleSend = () => {
    if (!inputValue.trim()) return

    addMessage(inputValue, 'user')
    
    if (waitingForInput === 'name') {
      setCustomerInfo(prev => ({ ...prev, name: inputValue }))
      setWaitingForInput('phone')
      addMessage(t('ask_phone'), 'bot')
    } else if (waitingForInput === 'phone') {
      setCustomerInfo(prev => ({ ...prev, phone: inputValue }))
      
      if (orderType === 'delivery') {
        setWaitingForInput('address')
        addMessage(t('ask_address'), 'bot')
      } else {
        addMessage(t('thank_you'), 'bot')
        setCurrentStep('complete')
        setWaitingForInput(null)
      }
    } else if (waitingForInput === 'address') {
      setCustomerInfo(prev => ({ ...prev, address: inputValue }))
      addMessage(t('thank_you'), 'bot')
      setCurrentStep('complete')
      setWaitingForInput(null)
    }

    setInputValue('')
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 bg-primary text-white p-4 rounded-full shadow-lg hover:bg-primary/90 transition-all"
        aria-label="Open chat"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-96 h-[600px] bg-white dark:bg-gray-800 rounded-lg shadow-2xl flex flex-col">
          {/* Header */}
          <div className="bg-primary text-white p-4 rounded-t-lg">
            <h3 className="font-bold text-lg">{t('title')}</h3>
            <p className="text-sm opacity-90">{t('subtitle')}</p>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] ${message.sender === 'user' ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'} rounded-lg p-3`}>
                  <p className="text-sm">{message.text}</p>
                  {message.buttons && message.buttons.length > 0 && (
                    <div className="flex flex-col gap-2 mt-3">
                      {message.buttons.map((button, index) => (
                        <button
                          key={index}
                          onClick={() => handleButtonClick(button.value, button.label)}
                          className="bg-white dark:bg-gray-600 text-gray-900 dark:text-white px-4 py-2 rounded hover:bg-gray-50 dark:hover:bg-gray-500 transition-colors text-sm"
                        >
                          {button.label}
                          {button.price && <span className="ml-2 font-bold">MAD {button.price}</span>}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t dark:border-gray-700 p-4">
            <div className="flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={t('type_message')}
                className="flex-1 px-4 py-2 border dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:text-white"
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
