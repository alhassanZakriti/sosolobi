import Image from 'next/image'
import { Plus } from 'lucide-react'
import { formatPrice } from '@/lib/utils'
import { Button } from '@/components/ui/button'

interface MenuItemCardProps {
  id: string
  name: string
  description: string
  price: number
  imageUrl: string
  isAvailable: boolean
  onAddToCart: () => void
}

export function MenuItemCard({
  name,
  description,
  price,
  imageUrl,
  isAvailable,
  onAddToCart,
}: MenuItemCardProps) {
  return (
    <div className="card overflow-hidden group">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={imageUrl}
          alt={name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {!isAvailable && (
          <div className="absolute inset-0 bg-dark/70 flex items-center justify-center">
            <span className="text-light font-semibold text-lg">Out of Stock</span>
          </div>
        )}
      </div>
      
      <div className="p-5">
        <h3 className="text-xl font-cairo font-bold mb-2">{name}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{description}</p>
        
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary">{formatPrice(price)}</span>
          <Button
            onClick={onAddToCart}
            disabled={!isAvailable}
            size="sm"
            className="flex items-center space-x-1"
          >
            <Plus className="w-4 h-4" />
            <span>Add</span>
          </Button>
        </div>
      </div>
    </div>
  )
}
