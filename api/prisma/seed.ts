import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

/**
 * Datos iniciales para desarrollo. Ejecuta: npm run db:seed
 */
async function main() {
  await prisma.user.upsert({
    where: { email: 'admin@kubik.dev' },
    update: {},
    create: { name: 'Admin Kubik', email: 'admin@kubik.dev' },
  })

  console.log('✅ Seed completado')
}

main()
  .catch(err => {
    console.error(err)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
