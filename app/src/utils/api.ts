import axios from 'axios'

/**
 * Instancia central de Axios para comunicarse con el backend (api/).
 *
 * La URL base se toma de `VITE_API_BASE_URL`. En desarrollo apunta a `/api`,
 * que Vite redirige (proxy) hacia http://localhost:3000 (ver vite.config.ts).
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? '/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Interceptor de request: agrega el token de autenticación si existe.
api.interceptors.request.use(config => {
  const token = localStorage.getItem('accessToken')

  if (token)
    config.headers.Authorization = `Bearer ${token}`

  return config
})

// Interceptor de response: normaliza el manejo de errores.
api.interceptors.response.use(
  response => response,
  error => {
    // Aquí puedes centralizar el manejo de errores (401 -> logout, etc.)
    return Promise.reject(error)
  },
)

export default api
