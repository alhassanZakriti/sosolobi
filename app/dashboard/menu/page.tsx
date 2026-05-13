'use client'

export const dynamic = 'force-dynamic'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { LoadingSpinner } from '@/components/ui/loading'
import { formatPrice } from '@/lib/utils'
import { useUploadThing } from '@/lib/uploadthing'
import toast from 'react-hot-toast'
import { Plus, Edit, Trash2, Power, PowerOff, Upload, X } from 'lucide-react'

interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  category: string
  imageUrl: string
  isAvailable: boolean
}

export default function MenuManagementPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'soupes',
    imageUrl: '',
    isAvailable: true,
  })
  const [isUploading, setIsUploading] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)

  const { startUpload } = useUploadThing('menuItemImage', {
    onClientUploadComplete: (res) => {
      if (res && res[0]) {
        setFormData({ ...formData, imageUrl: res[0].url })
        toast.success('Image uploaded successfully!')
        setSelectedFile(null)
        setIsUploading(false)
      }
    },
    onUploadError: (error) => {
      const errorMsg = error.message.includes('No secret provided') 
        ? 'UploadThing not configured. Please use URL input below or add UPLOADTHING credentials to .env file.'
        : `Upload failed: ${error.message}`
      toast.error(errorMsg, { duration: 5000 })
      setIsUploading(false)
      setSelectedFile(null)
    },
  })

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login')
    } else if (status === 'authenticated') {
      if (session?.user.role !== 'MANAGER') {
        router.push('/')
      } else {
        fetchMenuItems()
      }
    }
  }, [status, session, router])

  const fetchMenuItems = async () => {
    try {
      const response = await fetch('/api/admin/menu')
      const data = await response.json()
      setMenuItems(data)
    } catch (error) {
      toast.error('Failed to load menu items')
    } finally {
      setIsLoading(false)
    }
  }

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file')
      return
    }

    // Validate file size (4MB)
    if (file.size > 4 * 1024 * 1024) {
      toast.error('Image must be less than 4MB')
      return
    }

    setSelectedFile(file)
    setIsUploading(true)

    try {
      await startUpload([file])
    } catch (error) {
      toast.error('Upload failed')
      setIsUploading(false)
      setSelectedFile(null)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validate image URL is provided
    if (!formData.imageUrl || formData.imageUrl.trim() === '') {
      toast.error('Please provide an image URL or upload an image file')
      return
    }

    try {
      const url = editingItem ? `/api/admin/menu/${editingItem.id}` : '/api/admin/menu'
      const method = editingItem ? 'PATCH' : 'POST'

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (!response.ok) throw new Error('Failed to save item')

      toast.success(editingItem ? 'Item updated!' : 'Item created!')
      setShowModal(false)
      setEditingItem(null)
      setFormData({
        name: '',
        description: '',
        price: '',
        category: 'soupes',
        imageUrl: '',
        isAvailable: true,
      })
      setSelectedFile(null)
      setIsUploading(false)
      fetchMenuItems()
    } catch (error) {
      toast.error('Failed to save item')
    }
  }

  const handleEdit = (item: MenuItem) => {
    setEditingItem(item)
    setFormData({
      name: item.name,
      description: item.description,
      price: item.price.toString(),
      category: item.category,
      imageUrl: item.imageUrl,
      isAvailable: item.isAvailable,
    })
    setSelectedFile(null)
    setIsUploading(false)
    setShowModal(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return

    try {
      const response = await fetch(`/api/admin/menu/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) throw new Error('Failed to delete item')

      toast.success('Item deleted!')
      fetchMenuItems()
    } catch (error) {
      toast.error('Failed to delete item')
    }
  }

  const toggleAvailability = async (item: MenuItem) => {
    try {
      const response = await fetch(`/api/admin/menu/${item.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isAvailable: !item.isAvailable }),
      })

      if (!response.ok) throw new Error('Failed to update availability')

      toast.success('Availability updated!')
      fetchMenuItems()
    } catch (error) {
      toast.error('Failed to update availability')
    }
  }

  if (status === 'loading' || isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <LoadingSpinner size="lg" />
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-12 bg-gray-50">
        <div className="container-custom">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-cairo font-bold">Menu Management</h1>
            <Button
              onClick={() => {
                setEditingItem(null)
                setFormData({
                  name: '',
                  description: '',
                  price: '',
                  category: 'soupes',
                  imageUrl: '',
                  isAvailable: true,
                })
                setSelectedFile(null)
                setIsUploading(false)
                setShowModal(true)
              }}
              className="flex items-center space-x-2"
            >
              <Plus className="w-5 h-5" />
              <span>Add New Item</span>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuItems.map((item) => (
              <div key={item.id} className="card overflow-hidden">
                <div className="relative h-48">
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                  {!item.isAvailable && (
                    <div className="absolute inset-0 bg-dark/70 flex items-center justify-center">
                      <span className="text-light font-semibold">Unavailable</span>
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-cairo font-bold mb-2">{item.name}</h3>
                  <p className="text-gray-600 text-sm mb-2 line-clamp-2">
                    {item.description}
                  </p>
                  <p className="text-sm text-gray-500 mb-4 capitalize">{item.category}</p>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-primary">
                      {formatPrice(item.price)}
                    </span>
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      onClick={() => toggleAvailability(item)}
                      variant="outline"
                      size="sm"
                      className="flex-1"
                    >
                      {item.isAvailable ? (
                        <PowerOff className="w-4 h-4" />
                      ) : (
                        <Power className="w-4 h-4" />
                      )}
                    </Button>
                    <Button
                      onClick={() => handleEdit(item)}
                      variant="secondary"
                      size="sm"
                      className="flex-1"
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      onClick={() => handleDelete(item.id)}
                      variant="outline"
                      size="sm"
                      className="flex-1 !border-red-500 !text-red-500 hover:!bg-red-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-dark/50 z-50 flex items-center justify-center p-4">
          <div className="bg-light rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
            <h2 className="text-2xl font-cairo font-bold mb-6">
              {editingItem ? 'Edit Menu Item' : 'Add New Menu Item'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Info Banner */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                <div className="flex items-start space-x-3">
                  <svg className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  <div className="flex-1">
                    <p className="text-sm text-blue-800 font-medium">Image Upload Options</p>
                    <p className="text-xs text-blue-700 mt-1">
                      Upload an image file directly, or paste an image URL below. File upload requires UploadThing configuration.
                    </p>
                  </div>
                </div>
              </div>

              <Input
                label="Name *"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  required
                  rows={3}
                  className="input-field"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Price *"
                  type="number"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  required
                />
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                    className="input-field"
                    required
                  >
                    <option value="soupes">Soupes</option>
                    <option value="sandwichs">Sandwichs</option>
                    <option value="nasi">Nasi (Riz)</option>
                    <option value="bami">Bami (Nouilles)</option>
                    <option value="extras">Extras</option>
                    <option value="boissons">Boissons</option>
                  </select>
                </div>
              </div>

              {/* Image Upload Section */}
              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-700">
                  Menu Item Image *
                </label>
                
                {/* Upload Button */}
                <div className="flex items-center gap-3">
                  <label className="flex-1">
                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 hover:border-primary hover:bg-gray-50 transition-all cursor-pointer">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileSelect}
                        disabled={isUploading}
                        className="hidden"
                      />
                      <div className="flex flex-col items-center justify-center text-center">
                        <Upload className="w-10 h-10 text-gray-400 mb-2" />
                        {isUploading ? (
                          <div className="space-y-2">
                            <LoadingSpinner />
                            <p className="text-sm text-gray-600">Uploading...</p>
                          </div>
                        ) : selectedFile ? (
                          <div className="space-y-1">
                            <p className="text-sm font-medium text-gray-700">{selectedFile.name}</p>
                            <p className="text-xs text-gray-500">Click to change</p>
                          </div>
                        ) : (
                          <div className="space-y-1">
                            <p className="text-sm font-medium text-gray-700">Click to upload</p>
                            <p className="text-xs text-gray-500">PNG, JPG, GIF up to 4MB</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </label>
                </div>

                {/* Image Preview */}
                {formData.imageUrl && (
                  <div className="relative w-full h-48 border-2 border-gray-200 rounded-xl overflow-hidden">
                    <Image
                      src={formData.imageUrl}
                      alt="Preview"
                      fill
                      className="object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setFormData({ ...formData, imageUrl: '' })
                        setSelectedFile(null)
                      }}
                      className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {/* OR Manual URL Input */}
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500">Or enter URL</span>
                  </div>
                </div>

                <Input
                  label=""
                  type="url"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  placeholder="https://example.com/image.jpg"
                />
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="isAvailable"
                  checked={formData.isAvailable}
                  onChange={(e) =>
                    setFormData({ ...formData, isAvailable: e.target.checked })
                  }
                  className="w-4 h-4"
                />
                <label htmlFor="isAvailable" className="text-sm font-medium text-gray-700">
                  Available
                </label>
              </div>
              <div className="flex space-x-3 pt-4">
                <Button type="submit" className="flex-1">
                  {editingItem ? 'Update Item' : 'Create Item'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setShowModal(false)
                    setEditingItem(null)
                    setSelectedFile(null)
                    setIsUploading(false)
                  }}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}
