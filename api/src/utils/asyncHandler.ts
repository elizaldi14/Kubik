import type { NextFunction, Request, Response } from 'express'

/**
 * Envuelve un controlador async para que cualquier error/rejection se pase
 * automáticamente a `next()` y lo capture el errorHandler.
 * Evita tener try/catch en cada controlador.
 */
export const asyncHandler =
  (fn: (req: Request, res: Response, next: NextFunction) => Promise<unknown>) =>
  (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next)
  }
