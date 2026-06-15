import type { NextFunction, Request, Response } from 'express'
import { ZodError } from 'zod'
import { Prisma } from '@prisma/client'
import { ApiError } from '../utils/ApiError'
import { logger } from '../utils/logger'
import { isProduction } from '../config/env'

/**
 * Manejador de errores centralizado. Debe registrarse al final, después de
 * todas las rutas. Traduce errores conocidos (Zod, Prisma, ApiError) a
 * respuestas JSON consistentes.
 */
export const errorHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction,
) => {
  // Errores de validación de Zod
  if (err instanceof ZodError) {
    return res.status(400).json({
      status: 'error',
      message: 'Error de validación',
      details: err.flatten().fieldErrors,
    })
  }

  // Errores conocidos de Prisma (ej. violación de restricción única)
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2002') {
      return res.status(409).json({
        status: 'error',
        message: 'Ya existe un registro con ese valor único',
        details: err.meta,
      })
    }
    if (err.code === 'P2025') {
      return res.status(404).json({
        status: 'error',
        message: 'Registro no encontrado',
      })
    }
  }

  // Errores operacionales propios
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      status: 'error',
      message: err.message,
      ...(err.details ? { details: err.details } : {}),
    })
  }

  // Error no controlado
  logger.error(err)

  return res.status(500).json({
    status: 'error',
    message: 'Error interno del servidor',
    ...(isProduction ? {} : { stack: err instanceof Error ? err.stack : String(err) }),
  })
}
