import { Router } from 'express'
import { validate } from '../../middlewares/validate'
import { userController } from './user.controller'
import { createUserSchema, updateUserSchema, userIdParamSchema } from './user.schemas'

const router = Router()

router.get('/', userController.list)

router.get('/:id', validate({ params: userIdParamSchema }), userController.get)

router.post('/', validate({ body: createUserSchema }), userController.create)

router.put(
  '/:id',
  validate({ params: userIdParamSchema, body: updateUserSchema }),
  userController.update,
)

router.delete('/:id', validate({ params: userIdParamSchema }), userController.remove)

export default router
