import { PrismaClient } from '@prisma/client'
import { hash } from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')

  // Create a manager user
  const hashedPassword = await hash('manager123', 12)
  
  const manager = await prisma.user.upsert({
    where: { email: 'manager@sosolobi.com' },
    update: {},
    create: {
      email: 'manager@sosolobi.com',
      name: 'Manager SosoLobi',
      password: hashedPassword,
      role: 'MANAGER',
    },
  })

  console.log('✅ Created manager user:', manager.email)

  // Create a customer user
  const customerPassword = await hash('customer123', 12)
  
  const customer = await prisma.user.upsert({
    where: { email: 'customer@example.com' },
    update: {},
    create: {
      email: 'customer@example.com',
      name: 'John Doe',
      password: customerPassword,
      role: 'CUSTOMER',
    },
  })

  console.log('✅ Created customer user:', customer.email)

  // Sample menu items
  const menuItems = [
    // Starters
    {
      name: 'Bakabana',
      description: 'Fried plantain fritters, crispy on the outside and soft on the inside. A true Surinamese classic!',
      price: 6.99,
      category: 'starters',
      imageUrl: '/Food/food-1.jpeg',
      isAvailable: true,
    },
    {
      name: 'Bara',
      description: 'Crispy fried lentil cakes served with spicy chutney. Perfect as an appetizer!',
      price: 7.50,
      category: 'starters',
      imageUrl: '/Food/food-2.jpeg',
      isAvailable: true,
    },
    {
      name: 'Saoto Soup',
      description: 'Traditional Surinamese chicken soup with rice noodles, bean sprouts, and herbs.',
      price: 8.99,
      category: 'starters',
      imageUrl: '/Food/food-3.jpeg',
      isAvailable: true,
    },
    
    // Mains
    {
      name: 'Roti with Chicken Curry',
      description: 'Soft roti bread served with tender chicken curry, potatoes, and long beans. Our signature dish!',
      price: 14.99,
      category: 'mains',
      imageUrl: '/Food/food-4.jpeg',
      isAvailable: true,
    },
    {
      name: 'Nasi Goreng',
      description: 'Indonesian-style fried rice with vegetables, egg, chicken, and shrimp. Spiced to perfection.',
      price: 13.50,
      category: 'mains',
      imageUrl: '/Food/food-5.jpeg',
      isAvailable: true,
    },
    {
      name: 'Pom',
      description: 'Traditional Surinamese oven-baked dish with chicken and pomtajer root. Rich and creamy!',
      price: 16.99,
      category: 'mains',
      imageUrl: '/Food/food-6.jpeg',
      isAvailable: true,
    },
    {
      name: 'Moksi Meti',
      description: 'Mixed meat plate with salted beef, chicken, and pork. Served with rice and vegetables.',
      price: 18.99,
      category: 'mains',
      imageUrl: '/Food/food-7.jpeg',
      isAvailable: true,
    },
    {
      name: 'Bami',
      description: 'Surinamese-style noodles with vegetables, chicken, and shrimp. A complete meal!',
      price: 12.99,
      category: 'mains',
      imageUrl: '/Food/food-8.jpeg',
      isAvailable: true,
    },
    {
      name: 'Vegetarian Roti',
      description: 'Delicious vegetarian roti with curried chickpeas, potatoes, and long beans.',
      price: 11.99,
      category: 'mains',
      imageUrl: '/Food/food-9.jpeg',
      isAvailable: true,
    },

    // Drinks
    {
      name: 'Dawet',
      description: 'Traditional Surinamese coconut milk drink with palm sugar and jelly noodles. Refreshing!',
      price: 4.50,
      category: 'drinks',
      imageUrl: '/Food/food-10.jpeg',
      isAvailable: true,
    },
    {
      name: 'Fresh Soursop Juice',
      description: 'Freshly squeezed soursop juice. Naturally sweet and creamy.',
      price: 5.50,
      category: 'drinks',
      imageUrl: '/Food/food-11.jpeg',
      isAvailable: true,
    },
    {
      name: 'Ginger Beer',
      description: 'Homemade spicy ginger beer. Perfect for digestion!',
      price: 4.00,
      category: 'drinks',
      imageUrl: '/Food/food-12.jpeg',
      isAvailable: true,
    },
    {
      name: 'Parbo Beer',
      description: 'Authentic Surinamese lager beer. Ice cold and refreshing.',
      price: 5.00,
      category: 'drinks',
      imageUrl: '/Food/food-13.jpeg',
      isAvailable: true,
    },

    // Desserts
    {
      name: 'Bojo Cake',
      description: 'Traditional Surinamese cassava cake with coconut. Moist and delicious!',
      price: 5.99,
      category: 'desserts',
      imageUrl: '/Food/food-14.jpeg',
      isAvailable: true,
    },
    {
      name: 'Fiadu',
      description: 'Portuguese-Surinamese cake with raisins, almonds, and a hint of cinnamon.',
      price: 6.50,
      category: 'desserts',
      imageUrl: '/Food/food-15.jpeg',
      isAvailable: true,
    },
    {
      name: 'Coconut Drop',
      description: 'Sweet coconut candy with ginger and brown sugar. Chewy and satisfying!',
      price: 4.50,
      category: 'desserts',
      imageUrl: '/Food/food-16.jpeg',
      isAvailable: true,
    },
  ]

  console.log('🍛 Creating menu items...')

  for (const item of menuItems) {
    await prisma.menuItem.create({
      data: item,
    })
    console.log(`  ✅ Created: ${item.name}`)
  }

  console.log('\n🎉 Database seeding completed!')
  console.log('\n📝 Login credentials:')
  console.log('  Manager: manager@sosolobi.com / manager123')
  console.log('  Customer: customer@example.com / customer123')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
