const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

async function createManager() {
  try {
    console.log('Creating manager account...')
    
    // Hash the password
    const hashedPassword = await bcrypt.hash('manager123', 10)
    
    // Create or update the manager user
    const manager = await prisma.user.upsert({
      where: { email: 'manager@sosol-obi.ma' },
      update: {
        name: 'Manager',
        password: hashedPassword,
        role: 'MANAGER',
      },
      create: {
        email: 'manager@sosol-obi.ma',
        name: 'Manager',
        password: hashedPassword,
        role: 'MANAGER',
      },
    })
    
    console.log('✅ Manager account created successfully!')
    console.log('Email:', manager.email)
    console.log('Password: manager123')
    console.log('Role:', manager.role)
    console.log('\nYou can now login at: https://sosolobi.vercel.app/en/login')
  } catch (error) {
    console.error('❌ Error creating manager:', error)
  } finally {
    await prisma.$disconnect()
  }
}

createManager()
