import { cn } from '@/lib/utils'

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function LoadingSpinner({ size = 'md', className }: LoadingSpinnerProps) {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  }

  return (
    <div className={cn('flex justify-center items-center', className)}>
      <div
        className={cn(
          'animate-spin rounded-full border-4 border-gray-300 border-t-primary',
          sizes[size]
        )}
      />
    </div>
  )
}

export function LoadingSkeleton() {
  return (
    <div className="card overflow-hidden animate-pulse">
      <div className="h-48 bg-gray-300" />
      <div className="p-5 space-y-3">
        <div className="h-6 bg-gray-300 rounded w-3/4" />
        <div className="h-4 bg-gray-300 rounded w-full" />
        <div className="h-4 bg-gray-300 rounded w-2/3" />
        <div className="flex justify-between items-center">
          <div className="h-8 bg-gray-300 rounded w-20" />
          <div className="h-10 bg-gray-300 rounded w-24" />
        </div>
      </div>
    </div>
  )
}
