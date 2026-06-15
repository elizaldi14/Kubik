import { createApp } from './app'
import { env } from './config/env'
import { prisma } from './lib/prisma'
import { logger } from './utils/logger'

const app = createApp()

const server = app.listen(env.PORT, () => {
  logger.info(`🚀 API escuchando en http://localhost:${env.PORT}/api`)
  logger.info(`   Entorno: ${env.NODE_ENV}`)
})

/**
 * Apagado ordenado: cierra el servidor HTTP y la conexión de Prisma
 * cuando el proceso recibe una señal de terminación.
 */
const shutdown = async (signal: string) => {
  logger.warn(`Recibida señal ${signal}, cerrando...`)
  server.close(async () => {
    await prisma.$disconnect()
    logger.info('Servidor cerrado correctamente')
    process.exit(0)
  })
}

process.on('SIGINT', () => void shutdown('SIGINT'))
process.on('SIGTERM', () => void shutdown('SIGTERM'))

process.on('unhandledRejection', reason => {
  logger.error('Unhandled Rejection:', reason)
})
