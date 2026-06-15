import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3'
import { PrismaClient } from '@prisma/client'
import { isProduction } from '../config/env'

const globalForPrisma = globalThis as {
  prisma?: PrismaClient
}

const databaseUrl = process.env.DATABASE_URL

if (!databaseUrl) {
  throw new Error('DATABASE_URL no está definida')
}

const adapter = new PrismaBetterSqlite3({
  url: databaseUrl,
})

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
    log: isProduction
      ? ['error']
      : ['query', 'warn', 'error'],
  })

if (!isProduction) {
  globalForPrisma.prisma = prisma
}