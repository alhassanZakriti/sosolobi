const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting seed for SosoLobi — Cuisine Surinamaise...')

  // Clear existing data
  console.log('🗑️  Clearing existing menu items...')
  await prisma.orderItem.deleteMany()
  await prisma.order.deleteMany()
  await prisma.menuItem.deleteMany()
  
  console.log('👤 Creating manager account...')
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
  console.log('✅ Manager created: manager@sosol-obi.ma / manager123')

  console.log('🍽️  Seeding real menu items...')

  // 🥣 SOUPES
  await prisma.menuItem.create({
    data: {
      name: 'Saoto',
      description: 'Bouillon de poulet, germes de soja, vermicelles, pommes de terre frites, œuf dur, oignon frit et céleri.',
      price: 55,
      category: 'soupes',
      imageUrl: '/Food/food-1.jpeg',
      badge: '100+ commandés',
      isAvailable: true,
    },
  })

  // 🥪 SANDWICHS
  const sandwiches = [
    {
      name: 'Sandwich Chicken Curry',
      description: 'Filet de poulet à la sauce curry.',
      price: 35,
      badge: '100+ commandés',
    },
    {
      name: 'Sandwich Chicken Ketjap',
      description: 'Filet de poulet à la sauce soja.',
      price: 35,
      badge: null,
    },
    {
      name: 'Sandwich Beef Ketjap',
      description: 'Bœuf à la sauce soja.',
      price: 45,
      badge: null,
    },
  ]

  for (let i = 0; i < sandwiches.length; i++) {
    await prisma.menuItem.create({
      data: {
        ...sandwiches[i],
        category: 'sandwichs',
        imageUrl: `/Food/food-${i + 2}.jpeg`,
        isAvailable: true,
      },
    })
  }

  // 🍚 NASI (RIZ)
  const nasi = [
    {
      name: 'Nasi Vegetarian',
      description: 'Riz (blanc ou nasi) aux légumes et œuf au plat.',
      price: 75,
      badge: 'Végétarien',
    },
    {
      name: 'Nasi Chicken',
      description: 'Riz (blanc ou nasi) avec 2 morceaux de poulet, légumes et œuf.',
      price: 85,
      badge: null,
    },
    {
      name: 'Nasi Chicken Fillet',
      description: 'Riz (blanc ou nasi) au filet de poulet, légumes et œuf.',
      price: 90,
      badge: '100+ commandés',
    },
    {
      name: 'Nasi Beef',
      description: 'Riz (blanc ou nasi) au bœuf, légumes et œuf.',
      price: 95,
      badge: null,
    },
  ]

  for (let i = 0; i < nasi.length; i++) {
    await prisma.menuItem.create({
      data: {
        ...nasi[i],
        category: 'nasi',
        imageUrl: `/Food/food-${i + 5}.jpeg`,
        isAvailable: true,
      },
    })
  }

  // 🍜 BAMI (NOUILLES)
  const bami = [
    {
      name: 'Bami Vegetarian',
      description: 'Nouilles sautées aux légumes et œuf.',
      price: 75,
      badge: 'Végétarien',
    },
    {
      name: 'Bami Chicken',
      description: 'Nouilles sautées avec 2 morceaux de poulet, légumes et œuf.',
      price: 85,
      badge: null,
    },
    {
      name: 'Bami Chicken Fillet',
      description: 'Nouilles sautées au filet de poulet, légumes et œuf.',
      price: 90,
      badge: '100+ commandés',
    },
    {
      name: 'Bami Beef',
      description: 'Nouilles sautées au bœuf, légumes et œuf.',
      price: 95,
      badge: null,
    },
  ]

  for (let i = 0; i < bami.length; i++) {
    await prisma.menuItem.create({
      data: {
        ...bami[i],
        category: 'bami',
        imageUrl: `/Food/food-${i + 9}.jpeg`,
        isAvailable: true,
      },
    })
  }

  // ➕ EXTRAS
  const extras = [
    {
      name: 'Portion Nasi',
      description: 'Portion de riz frit.',
      price: 40,
    },
    {
      name: 'Portion Bami',
      description: 'Portion de nouilles sautées.',
      price: 40,
    },
    {
      name: 'Concombre',
      description: 'Concombre mariné.',
      price: 10,
    },
    {
      name: 'Sauce Cacahuète',
      description: 'Sauce cacahuète surinamaise.',
      price: 10,
    },
  ]

  for (let i = 0; i < extras.length; i++) {
    await prisma.menuItem.create({
      data: {
        ...extras[i],
        category: 'extras',
        imageUrl: `/Food/food-${i + 13}.jpeg`,
        badge: null,
        isAvailable: true,
      },
    })
  }

  // 🥤 BOISSONS
  const boissons = [
    {
      name: 'Sidi Ali',
      description: 'Eau minérale 50 cl.',
      price: 10,
    },
    {
      name: 'Glass Tropical',
      description: 'Boisson tropicale.',
      price: 10,
    },
    {
      name: 'Glass Pomme',
      description: 'Boisson pomme.',
      price: 10,
    },
    {
      name: 'Glass Cola',
      description: 'Cola.',
      price: 10,
    },
  ]

  for (let i = 0; i < boissons.length; i++) {
    await prisma.menuItem.create({
      data: {
        ...boissons[i],
        category: 'boissons',
        imageUrl: `/Food/food-${i + 17}.jpeg`,
        badge: null,
        isAvailable: true,
      },
    })
  }

  console.log('✅ Real menu seeded successfully!')
  console.log('📊 Summary:')
  console.log('   - 1 Soupe')
  console.log('   - 3 Sandwichs')
  console.log('   - 4 Nasi (Riz)')
  console.log('   - 4 Bami (Nouilles)')
  console.log('   - 4 Extras')
  console.log('   - 4 Boissons')
  console.log('   Total: 20 items')
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
