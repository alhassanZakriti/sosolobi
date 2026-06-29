import Image from 'next/image'
import { Plus, Check } from 'lucide-react'
import { formatPrice } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { useState } from 'react'

interface MenuItemCardProps {
  id: string
  name: string
  description: string
  price: number
  imageUrl: string
  isAvailable: boolean
  badge?: string | null
  onAddToCart: () => void
}

export function MenuItemCard({
  name,
  description,
  price,
  imageUrl,
  isAvailable,
  badge,
  onAddToCart,
}: MenuItemCardProps) {
  const [isAdding, setIsAdding] = useState(false)

  const handleAddToCart = () => {
    setIsAdding(true)
    onAddToCart()
    setTimeout(() => setIsAdding(false), 600)
  }

  return (
    <div className="card overflow-hidden group hover:shadow-2xl hover:scale-105 transition-all duration-300 border border-gray-200 hover:border-primary/30 animate-fade-in">
      <div className="relative h-56 overflow-hidden">
        <Image
          src={imageUrl}
          alt={name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {badge && (
          <div className={`absolute top-4 right-4 px-3 py-1.5 rounded-full text-xs font-bold backdrop-blur-md shadow-lg ${
            badge === 'Végétarien' 
              ? 'bg-green-500/90 text-white' 
              : 'bg-primary/90 text-white'
          }`}>
            {badge}
          </div>
        )}
        {!isAvailable && (
          <div className="absolute inset-0 bg-dark/70 flex items-center justify-center backdrop-blur-sm">
            <span className="text-light font-semibold text-lg">Rupture de stock</span>
          </div>
        )}
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-cairo font-bold mb-2 group-hover:text-primary transition-colors">{name}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{description}</p>
        
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary">{formatPrice(price)}</span>
          <Button
            onClick={handleAddToCart}
            disabled={!isAvailable || isAdding}
            size="sm"
            className={`flex items-center space-x-1 transition-all duration-300 ${
              isAdding ? 'bg-green-600 hover:bg-green-600' : ''
            }`}
          >
            {isAdding ? (
              <>
                <Check className="w-4 h-4 animate-bounce-once" />
                <span>Ajouté</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
                <span>Ajouter</span>
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}
