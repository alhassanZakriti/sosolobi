import { PrismaClient } from '@prisma/client'
import { hash } from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')

  // Create a manager user
  const hashedPassword = await hash('manager123', 12)
  
  const manager = await prisma.user.upsert({
    where: { email: 'manager@sosol-obi.ma' },
    update: {},
    create: {
      email: 'manager@sosol-obi.ma',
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
    // Soupes
    {
      name: 'Saoto',
      description: 'Bouillon de poulet, garnis de œuf, vermicelle, pousse de soja, oignons frits et citron',
      price: 65,
      category: 'soupes',
      imageUrl: '/images/food/food-22.jpeg',
      isAvailable: true,
    },
    
    // Sandwichs
    {
      name: 'Sandwich Chicken Curry',
      description: 'Pain de sandwich au curry',
      price: 35,
      category: 'sandwichs',
      imageUrl: '/images/food/food-1.jpeg',
      isAvailable: true,
    },
    {
      name: 'Sandwich Chicken Ketjap',
      description: 'Pain de sandwich à la sauce soja',
      price: 35,
      category: 'sandwichs',
      imageUrl: '/images/food/food-2.jpeg',
      isAvailable: true,
    },
    {
      name: 'Sandwich Beef Ketjap',
      description: 'Pain de sandwich à la sauce soja',
      price: 45,
      category: 'sandwichs',
      imageUrl: '/images/food/food-6.jpeg',
      isAvailable: true,
    },
    
    // Nasi
    {
      name: 'Nasi Vegetarian',
      description: 'Riz, salades au curry avec légumes et œuf au plat',
      price: 75,
      category: 'nasi',
      imageUrl: '/images/food/food-3.jpeg',
      isAvailable: true,
      badge: 'DISPONIBLE',
    },
    {
      name: 'Nasi Chicken',
      description: 'Riz, salades au curry avec 2 morceaux de poulet, légumes et œuf',
      price: 85,
      category: 'nasi',
      imageUrl: '/images/food/food-9.jpeg',
      isAvailable: true,
    },
    {
      name: 'Nasi Chicken Fillet',
      description: 'Riz, salades au curry en filet de poulet, légumes et œuf',
      price: 90,
      category: 'nasi',
      imageUrl: '/images/food/food-10.jpeg',
      isAvailable: true,
    },
    {
      name: 'Nasi Beef',
      description: 'Riz, salades au curry au bœuf, légumes et œuf',
      price: 95,
      category: 'nasi',
      imageUrl: '/images/food/food-8.jpeg',
      isAvailable: true,
    },
    
    // Bami
    {
      name: 'Bami Vegetarian',
      description: 'Nouilles sautées aux légumes et œuf au plat',
      price: 75,
      category: 'bami',
      imageUrl: '/images/food/food-4.jpeg',
      isAvailable: true,
      badge: 'DISPONIBLE',
    },
    {
      name: 'Bami Chicken',
      description: 'Nouilles sautées avec 2 morceaux de poulet, légumes et œuf',
      price: 85,
      category: 'bami',
      imageUrl: '/images/food/food-12.jpeg',
      isAvailable: true,
    },
    {
      name: 'Bami Chicken Fillet',
      description: 'Nouilles sautées en filet de poulet, légumes et œuf',
      price: 90,
      category: 'bami',
      imageUrl: '/images/food/food-15.jpeg',
      isAvailable: true,
    },
    {
      name: 'Bami Beef',
      description: 'Nouilles sautées au bœuf, légumes et œuf',
      price: 95,
      category: 'bami',
      imageUrl: '/images/food/food-5.jpeg',
      isAvailable: true,
    },
    
    // Extras
    {
      name: 'Portion Nasi',
      description: 'Portion de riz',
      price: 40,
      category: 'extras',
      imageUrl: '/images/food/food-25.jpeg',
      isAvailable: true,
    },
    {
      name: 'Portion Bami',
      description: 'Portion de nouilles sautées',
      price: 40,
      category: 'extras',
      imageUrl: '/images/food/food-19.jpeg',
      isAvailable: true,
    },
    {
      name: 'Concombre',
      description: 'Concombre frais',
      price: 10,
      category: 'extras',
      imageUrl: '/images/food/food-18.jpeg',
      isAvailable: true,
    },
    {
      name: 'Sauce Cacahuète',
      description: 'Sauce arachide surinamaise',
      price: 10,
      category: 'extras',
      imageUrl: '/images/food/food-17.jpeg',
      isAvailable: true,
    },
    
    // Boissons
    {
      name: 'Sidi Ali',
      description: 'Eau minérale 50 cl',
      price: 10,
      category: 'boissons',
      imageUrl: '/images/food/sidi-ali.jpg',
      isAvailable: true,
    },
    {
      name: 'Glass Tropical',
      description: 'Boisson tropicale',
      price: 10,
      category: 'boissons',
      imageUrl: '/images/food/tropical.jpeg',
      isAvailable: true,
    },
    {
      name: 'Glass Pomme',
      description: 'Jus de pomme',
      price: 10,
      category: 'boissons',
      imageUrl: '/images/food/poms.jpg',
      isAvailable: true,
    },
    {
      name: 'Glass Cola',
      description: 'Coca Cola',
      price: 10,
      category: 'boissons',
      imageUrl: '/images/food/cola.jpg',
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
  console.log('  Manager: manager@sosol-obi.ma / manager123')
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
