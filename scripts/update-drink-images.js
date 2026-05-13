const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

const drinkUpdates = [
  {
    name: 'Sidi Ali',
    imageUrl: '/images/food/sidi-ali.jpg'
  },
  {
    name: 'Glass Tropical',
    imageUrl: '/images/food/tropical.jpeg'
  },
  {
    name: 'Glass Pomme',
    imageUrl: '/images/food/poms.jpg'
  },
  {
    name: 'Glass Cola',
    imageUrl: '/images/food/cola.jpg'
  }
]

async function main() {
  console.log('🔄 Updating drink images...')
  
  for (const drink of drinkUpdates) {
    const updated = await prisma.menuItem.updateMany({
      where: { name: drink.name },
      data: { imageUrl: drink.imageUrl }
    })
    
    if (updated.count > 0) {
      console.log(`✓ Updated: ${drink.name} → ${drink.imageUrl}`)
    } else {
      console.log(`⚠ Not found: ${drink.name}`)
    }
  }
  
  console.log('\n✅ Drink images updated successfully!')
}

main()
  .catch((e) => {
    console.error('Error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
