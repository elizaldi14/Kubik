import 'dotenv/config'
import { z } from 'zod'

/**
 * Esquema de variables de entorno. Si falta alguna o tiene un tipo inválido,
 * la app falla al arrancar con un mensaje claro (fail-fast).
 */
const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().default(3000),
  DATABASE_URL: z.string().url({ message: 'DATABASE_URL debe ser una URL de conexión válida' }),
  CORS_ORIGIN: z.string().default('http://localhost:5173'),
})

const parsed = envSchema.safeParse(process.env)

if (!parsed.success) {
  console.error('❌ Variables de entorno inválidas:')
  console.error(parsed.error.flatten().fieldErrors)
  process.exit(1)
}

export const env = parsed.data

export const isProduction = env.NODE_ENV === 'production'
