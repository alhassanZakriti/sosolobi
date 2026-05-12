import { execSync } from 'child_process'

try {
  console.log('🚀 Running seed script with tsx...')
  execSync('npx tsx prisma/seed.ts', { stdio: 'inherit' })
} catch (error) {
  console.error('Failed to run seed script')
  process.exit(1)
}
