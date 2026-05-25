import { db } from '@/lib/db'
import { hash } from 'bcryptjs'

async function seedAdmin() {
  console.log('🔑 Seeding admin user...')

  const existingAdmin = await db.adminUser.findFirst()

  if (existingAdmin) {
    console.log('⏭️ Admin user already exists')
    console.log(`   Email: ${existingAdmin.email}`)
    return
  }

  const hashedPassword = await hash('admin123', 12)

  const admin = await db.adminUser.create({
    data: {
      email: 'admin@portfolio.com',
      password: hashedPassword,
      name: 'Admin',
    },
  })

  console.log('✅ Admin user created!')
  console.log(`   Email: ${admin.email}`)
  console.log(`   Password: admin123`)
  console.log('   ⚠️  Please change the password after first login!')
}

seedAdmin()
  .catch((e) => {
    console.error('Seed admin failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })
