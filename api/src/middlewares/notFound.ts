import type { Request, Response } from 'express'

/**
 * Captura cualquier ruta no definida y responde 404 en formato JSON.
 */
export const notFound = (req: Request, res: Response) => {
  res.status(404).json({
    status: 'error',
    message: `Ruta no encontrada: ${req.method} ${req.originalUrl}`,
  })
}
