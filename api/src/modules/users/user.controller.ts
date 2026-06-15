import type { Request, Response } from 'express'
import { asyncHandler } from '../../utils/asyncHandler'
import { userService } from './user.service'

export const userController = {
  list: asyncHandler(async (_req: Request, res: Response) => {
    const users = await userService.findAll()

    res.json({ status: 'success', data: users })
  }),

  get: asyncHandler(async (req: Request, res: Response) => {
    const user = await userService.findById(Number(req.params.id))

    res.json({ status: 'success', data: user })
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    const user = await userService.create(req.body)

    res.status(201).json({ status: 'success', data: user })
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const user = await userService.update(Number(req.params.id), req.body)

    res.json({ status: 'success', data: user })
  }),

  remove: asyncHandler(async (req: Request, res: Response) => {
    await userService.remove(Number(req.params.id))

    res.status(204).send()
  }),
}
