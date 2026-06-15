import { Router } from 'express'
import healthRoutes from '../modules/health/health.routes'
import userRoutes from '../modules/users/user.routes'

/**
 * Router raíz de la API. Aquí se montan todos los módulos bajo /api.
 * Para agregar un módulo nuevo: créalo en src/modules/<nombre> y regístralo aquí.
 */
const router = Router()

router.use('/health', healthRoutes)
router.use('/users', userRoutes)

export default router
