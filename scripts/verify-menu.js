const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function verify() {
  const count = await prisma.menuItem.count()
  const categories = await prisma.menuItem.groupBy({
    by: ['category'],
    _count: { category: true }
  })
  
  console.log('✅ Total menu items:', count)
  console.log('\n📊 Items by category:')
  categories.forEach(c => console.log(`   ${c.category}: ${c._count.category} items`))
  
  await prisma.$disconnect()
}

verify()
