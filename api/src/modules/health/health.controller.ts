import type { Request, Response } from 'express'
import { prisma } from '../../lib/prisma'
import { asyncHandler } from '../../utils/asyncHandler'

/**
 * GET /api/health
 * Comprueba que el servidor responde y que la base de datos está accesible.
 */
export const getHealth = asyncHandler(async (_req: Request, res: Response) => {
  let database = 'up'

  try {
    await prisma.$queryRaw`SELECT 1`
  }
  catch {
    database = 'down'
  }

  res.json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    services: { database },
  })
})
