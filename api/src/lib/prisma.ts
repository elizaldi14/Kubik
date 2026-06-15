import { PrismaClient } from '@prisma/client'
import { isProduction } from '../config/env'

/**
 * Cliente Prisma como singleton.
 *
 * En desarrollo, el hot-reload puede crear múltiples instancias y agotar
 * las conexiones; por eso lo cacheamos en `globalThis`.
 */
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient }

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: isProduction ? ['error'] : ['query', 'warn', 'error'],
  })

if (!isProduction)
  globalForPrisma.prisma = prisma
