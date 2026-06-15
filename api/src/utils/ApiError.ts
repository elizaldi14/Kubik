/**
 * Error operacional con código HTTP. Permite lanzar errores controlados
 * desde cualquier capa y que el errorHandler responda con el status correcto.
 */
export class ApiError extends Error {
  public readonly statusCode: number
  public readonly isOperational: boolean
  public readonly details?: unknown

  constructor(statusCode: number, message: string, details?: unknown) {
    super(message)
    this.statusCode = statusCode
    this.isOperational = true
    this.details = details
    Object.setPrototypeOf(this, ApiError.prototype)
    Error.captureStackTrace(this, this.constructor)
  }

  static badRequest(message = 'Solicitud inválida', details?: unknown) {
    return new ApiError(400, message, details)
  }

  static unauthorized(message = 'No autorizado') {
    return new ApiError(401, message)
  }

  static forbidden(message = 'Acceso denegado') {
    return new ApiError(403, message)
  }

  static notFound(message = 'Recurso no encontrado') {
    return new ApiError(404, message)
  }

  static conflict(message = 'Conflicto', details?: unknown) {
    return new ApiError(409, message, details)
  }

  static internal(message = 'Error interno del servidor') {
    return new ApiError(500, message)
  }
}
