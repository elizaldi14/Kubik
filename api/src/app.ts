import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import { env, isProduction } from './config/env'
import routes from './routes'
import { notFound } from './middlewares/notFound'
import { errorHandler } from './middlewares/errorHandler'

/**
 * Construye y configura la instancia de Express (sin levantar el servidor).
 * Mantenerlo separado de server.ts facilita los tests de integración.
 */
export const createApp = () => {
  const app = express()

  // Seguridad y utilidades base
  app.use(helmet())
  app.use(
    cors({
      origin: env.CORS_ORIGIN.split(',').map(o => o.trim()),
      credentials: true,
    }),
  )
  app.use(express.json())
  app.use(express.urlencoded({ extended: true }))
  app.use(morgan(isProduction ? 'combined' : 'dev'))

  // Rutas de la API
  app.use('/api', routes)

  // 404 + manejador de errores (siempre al final)
  app.use(notFound)
  app.use(errorHandler)

  return app
}
