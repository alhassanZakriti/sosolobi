const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting menu update for SosoLobi...')

  // Clear existing menu items
  console.log('🗑️  Clearing existing menu items...')
  await prisma.orderItem.deleteMany()
  await prisma.order.deleteMany()
  await prisma.menuItem.deleteMany()
  
  console.log('👤 Ensuring manager account exists...')
  const hashedPassword = await bcrypt.hash('manager123', 10)
  await prisma.user.upsert({
    where: { email: 'manager@sosol-obi.ma' },
    update: {
      password: hashedPassword,
      role: 'MANAGER',
    },
    create: {
      name: 'Manager',
      email: 'manager@sosol-obi.ma',
      password: hashedPassword,
      role: 'MANAGER',
    },
  })
  console.log('✅ Manager account ready')

  console.log('🍽️  Adding new menu items...')

  // 🥪 SANDWICHES
  const sandwiches = [
    {
      name: 'Chicken Curry Sandwich',
      description: 'Sandwich au poulet curry surinamais',
      price: 45,
      imageUrl: '/Food/food-2.jpeg',
    },
    {
      name: 'Chicken Ketjap Sandwich',
      description: 'Sandwich au poulet ketjap',
      price: 45,
      imageUrl: '/Food/food-3.jpeg',
    },
    {
      name: 'Beef Sandwich',
      description: 'Sandwich au bœuf',
      price: 60,
      imageUrl: '/Food/food-4.jpeg',
    },
    {
      name: 'Mix Sandwich (Beef + Chicken Fillet)',
      description: 'Sandwich mixte bœuf et filet de poulet',
      price: 55,
      imageUrl: '/Food/food-5.jpeg',
    },
  ]

  for (const item of sandwiches) {
    await prisma.menuItem.create({
      data: {
        ...item,
        category: 'sandwichs',
        badge: null,
        isAvailable: true,
      },
    })
  }

  // 🥪 MENU SANDWICHEN (FRIES + GLASS)
  const menuSandwiches = [
    {
      name: 'Menu Chicken Curry',
      description: 'Sandwich poulet curry avec frites et boisson',
      price: 55,
      imageUrl: '/Food/food-6.jpeg',
      badge: 'Frites + Boisson',
    },
    {
      name: 'Menu Chicken Ketjap',
      description: 'Sandwich poulet ketjap avec frites et boisson',
      price: 55,
      imageUrl: '/Food/food-7.jpeg',
      badge: 'Frites + Boisson',
    },
    {
      name: 'Menu Beef',
      description: 'Sandwich bœuf avec frites et boisson',
      price: 70,
      imageUrl: '/Food/food-8.jpeg',
      badge: 'Frites + Boisson',
    },
    {
      name: 'Menu Mix (Beef + Chicken Fillet)',
      description: 'Sandwich mixte avec frites et boisson',
      price: 65,
      imageUrl: '/Food/food-9.jpeg',
      badge: 'Frites + Boisson',
    },
  ]

  for (const item of menuSandwiches) {
    await prisma.menuItem.create({
      data: {
        ...item,
        category: 'sandwichs',
        isAvailable: true,
      },
    })
  }

  // 🍚 PLAT WHITE RICE
  const whiteRicePlates = [
    {
      name: 'White Rice Vegetarian',
      description: 'Riz blanc avec légumes',
      price: 50,
      imageUrl: '/Food/food-10.jpeg',
      badge: 'Végétarien',
    },
    {
      name: 'White Rice Curry Chicken Fillet',
      description: 'Riz blanc avec filet de poulet curry',
      price: 65,
      imageUrl: '/Food/food-11.jpeg',
    },
    {
      name: 'White Rice Ketjap Chicken Fillet',
      description: 'Riz blanc avec filet de poulet ketjap',
      price: 65,
      imageUrl: '/Food/food-12.jpeg',
    },
    {
      name: 'White Rice Beef',
      description: 'Riz blanc avec bœuf',
      price: 85,
      imageUrl: '/Food/food-13.jpeg',
    },
    {
      name: 'White Rice Chicken',
      description: 'Riz blanc avec poulet',
      price: 60,
      imageUrl: '/Food/food-14.jpeg',
    },
  ]

  for (const item of whiteRicePlates) {
    await prisma.menuItem.create({
      data: {
        ...item,
        category: 'plats-riz',
        badge: item.badge || null,
        isAvailable: true,
      },
    })
  }

  // 🍛 PLATES NASI
  const nasiPlates = [
    {
      name: 'Nasi Vegetarian',
      description: 'Riz nasi aux légumes et œuf',
      price: 80,
      imageUrl: '/Food/food-15.jpeg',
      badge: 'Végétarien',
    },
    {
      name: 'Nasi Chicken Pieces',
      description: 'Riz nasi avec morceaux de poulet',
      price: 90,
      imageUrl: '/Food/food-16.jpeg',
    },
    {
      name: 'Nasi Chicken Fillet (Ketjap or Curry)',
      description: 'Riz nasi avec filet de poulet ketjap ou curry',
      price: 95,
      imageUrl: '/Food/food-17.jpeg',
      badge: '100+ commandés',
    },
    {
      name: 'Nasi Beef',
      description: 'Riz nasi avec bœuf',
      price: 100,
      imageUrl: '/Food/food-18.jpeg',
    },
  ]

  for (const item of nasiPlates) {
    await prisma.menuItem.create({
      data: {
        ...item,
        category: 'nasi',
        badge: item.badge || null,
        isAvailable: true,
      },
    })
  }

  // 🍜 PLATES BAMI
  const bamiPlates = [
    {
      name: 'Bami Vegetarian',
      description: 'Nouilles bami aux légumes et œuf',
      price: 75,
      imageUrl: '/Food/food-19.jpeg',
      badge: 'Végétarien',
    },
    {
      name: 'Bami Chicken Pieces',
      description: 'Nouilles bami avec morceaux de poulet',
      price: 85,
      imageUrl: '/Food/food-20.jpeg',
    },
    {
      name: 'Bami Chicken Fillet (Ketjap or Curry)',
      description: 'Nouilles bami avec filet de poulet ketjap ou curry',
      price: 90,
      imageUrl: '/Food/food-21.jpeg',
    },
    {
      name: 'Bami Beef',
      description: 'Nouilles bami avec bœuf',
      price: 95,
      imageUrl: '/Food/food-22.jpeg',
    },
  ]

  for (const item of bamiPlates) {
    await prisma.menuItem.create({
      data: {
        ...item,
        category: 'bami',
        badge: item.badge || null,
        isAvailable: true,
      },
    })
  }

  // 🥣 SOUPE
  const soups = [
    {
      name: 'Saoto',
      description: 'Soupe surinamaise traditionnelle',
      price: 60,
      imageUrl: '/Food/food-1.jpeg',
      badge: '100+ commandés',
    },
    {
      name: 'Saoto with Rice',
      description: 'Soupe surinamaise avec riz',
      price: 70,
      imageUrl: '/Food/food-23.jpeg',
    },
  ]

  for (const item of soups) {
    await prisma.menuItem.create({
      data: {
        ...item,
        category: 'soupes',
        badge: item.badge || null,
        isAvailable: true,
      },
    })
  }

  // 🔀 MIX PLATES
  const mixPlates = [
    {
      name: 'BAMI + NASI Chicken',
      description: 'Mélange bami et nasi avec poulet',
      price: 90,
      imageUrl: '/Food/food-24.jpeg',
    },
    {
      name: 'BAMI + NASI Chicken Fillet',
      description: 'Mélange bami et nasi avec filet de poulet',
      price: 95,
      imageUrl: '/Food/food-25.jpeg',
    },
    {
      name: 'BAMI + NASI Beef',
      description: 'Mélange bami et nasi avec bœuf',
      price: 100,
      imageUrl: '/Food/food-26.jpeg',
    },
    {
      name: 'Bami Mix (Chicken Fillet & Beef)',
      description: 'Bami mixte avec filet de poulet et bœuf',
      price: 100,
      imageUrl: '/Food/food-27.jpeg',
    },
    {
      name: 'Bami Mix (Chicken & Beef)',
      description: 'Bami mixte avec poulet et bœuf',
      price: 95,
      imageUrl: '/Food/food-28.jpeg',
    },
    {
      name: 'Nasi Mix (Chicken Fillet & Beef)',
      description: 'Nasi mixte avec filet de poulet et bœuf',
      price: 110,
      imageUrl: '/Food/food-15.jpeg',
    },
    {
      name: 'Nasi Mix (Chicken & Beef)',
      description: 'Nasi mixte avec poulet et bœuf',
      price: 100,
      imageUrl: '/Food/food-16.jpeg',
    },
  ]

  for (const item of mixPlates) {
    await prisma.menuItem.create({
      data: {
        ...item,
        category: 'mix',
        badge: null,
        isAvailable: true,
      },
    })
  }

  // ➕ EXTRA
  const extras = [
    {
      name: 'NASI',
      description: 'Portion de riz nasi',
      price: 50,
      imageUrl: '/Food/food-15.jpeg',
    },
    {
      name: 'BAMI',
      description: 'Portion de nouilles bami',
      price: 40,
      imageUrl: '/Food/food-19.jpeg',
    },
    {
      name: 'Boiled Egg',
      description: 'Œuf dur',
      price: 5,
      imageUrl: '/Food/food-10.jpeg',
    },
    {
      name: 'Cucumber',
      description: 'Concombre mariné',
      price: 10,
      imageUrl: '/Food/food-11.jpeg',
    },
    {
      name: 'White Rice',
      description: 'Portion de riz blanc',
      price: 30,
      imageUrl: '/Food/food-12.jpeg',
    },
    {
      name: 'Madame Jeanet',
      description: 'Sauce piquante madame jeanet',
      price: 10,
      imageUrl: '/Food/food-13.jpeg',
    },
    {
      name: 'Pendasause',
      description: 'Sauce cacahuète surinamaise',
      price: 10,
      imageUrl: '/Food/food-14.jpeg',
    },
    {
      name: 'Spicy for Plates',
      description: 'Supplément piment pour plats',
      price: 5,
      imageUrl: '/Food/food-17.jpeg',
    },
    {
      name: 'Spicy for Sandwich',
      description: 'Supplément piment pour sandwich',
      price: 5,
      imageUrl: '/Food/food-18.jpeg',
    },
  ]

  for (const item of extras) {
    await prisma.menuItem.create({
      data: {
        ...item,
        category: 'extras',
        badge: null,
        isAvailable: true,
      },
    })
  }

  // 🥤 BOISSONS (Adding drinks)
  const drinks = [
    {
      name: 'Coca-Cola',
      description: 'Coca-Cola 33cl',
      price: 10,
      imageUrl: '/Food/cola.jpg',
    },
    {
      name: 'Sidi Ali',
      description: 'Eau minérale 50cl',
      price: 10,
      imageUrl: '/Food/sidi-ali.jpg',
    },
    {
      name: 'Tropical',
      description: 'Jus tropical',
      price: 15,
      imageUrl: '/Food/tropical.jpeg',
    },
    {
      name: 'Poms',
      description: 'Jus Poms',
      price: 15,
      imageUrl: '/Food/poms.jpg',
    },
  ]

  for (const item of drinks) {
    await prisma.menuItem.create({
      data: {
        ...item,
        category: 'boissons',
        badge: null,
        isAvailable: true,
      },
    })
  }

  console.log('✅ Menu update completed successfully!')
  console.log('📊 Summary:')
  console.log('   - Sandwiches: 8 items')
  console.log('   - White Rice Plates: 5 items')
  console.log('   - Nasi Plates: 4 items')
  console.log('   - Bami Plates: 4 items')
  console.log('   - Soups: 2 items')
  console.log('   - Mix Plates: 7 items')
  console.log('   - Extras: 9 items')
  console.log('   - Drinks: 4 items')
  console.log('   - TOTAL: 43 menu items')
}

main()
  .catch((e) => {
    console.error('❌ Error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
