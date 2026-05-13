const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function main() {
  console.log('🗑️  Deleting all menu items...')

  try {
    const result = await prisma.menuItem.deleteMany({})
    console.log(`✅ Successfully deleted ${result.count} menu items`)
  } catch (error) {
    console.error('❌ Error deleting menu items:', error)
    throw error
  }
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
