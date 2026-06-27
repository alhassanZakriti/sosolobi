import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

// In next.config.js or your route handler
export const config = {
  api: {
    bodyParser: {
      sizeLimit: '10mb', // base64 images are ~33% larger than original
    },
  },
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')

    const where = category
      ? { category: category.toLowerCase(), isAvailable: true }
      : { isAvailable: true }

    const menuItems = await prisma.menuItem.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(menuItems)
  } catch (error) {
    console.error('Error fetching menu items:', error)
    return NextResponse.json(
      { error: 'Failed to fetch menu items' },
      { status: 500 }
    )
  }
}
