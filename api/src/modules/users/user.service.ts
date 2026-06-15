import { prisma } from '../../lib/prisma'
import { ApiError } from '../../utils/ApiError'
import type { CreateUserInput, UpdateUserInput } from './user.schemas'

/**
 * Capa de servicio: contiene la lógica de negocio y el acceso a datos.
 * Los controladores solo orquestan request/response y delegan aquí.
 */
export const userService = {
  findAll() {
    return prisma.user.findMany({ orderBy: { createdAt: 'desc' } })
  },

  async findById(id: number) {
    const user = await prisma.user.findUnique({ where: { id } })

    if (!user)
      throw ApiError.notFound('Usuario no encontrado')

    return user
  },

  create(data: CreateUserInput) {
    return prisma.user.create({ data })
  },

  async update(id: number, data: UpdateUserInput) {
    await this.findById(id)

    return prisma.user.update({ where: { id }, data })
  },

  async remove(id: number) {
    await this.findById(id)
    await prisma.user.delete({ where: { id } })
  },
}
