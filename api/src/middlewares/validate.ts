import type { NextFunction, Request, Response } from 'express'
import type { ZodTypeAny } from 'zod'

interface Schemas {
  body?: ZodTypeAny
  params?: ZodTypeAny
  query?: ZodTypeAny
}

/**
 * Middleware genérico de validación. Recibe esquemas Zod para body/params/query,
 * valida y reemplaza los valores con la versión parseada/tipada.
 * Si falla, lanza el ZodError que captura el errorHandler.
 */
export const validate =
  (schemas: Schemas) =>
  (req: Request, _res: Response, next: NextFunction) => {
    try {
      if (schemas.body)
        req.body = schemas.body.parse(req.body)
      if (schemas.params)
        req.params = schemas.params.parse(req.params)
      if (schemas.query)
        Object.assign(req.query, schemas.query.parse(req.query))

      next()
    }
    catch (err) {
      next(err)
    }
  }
