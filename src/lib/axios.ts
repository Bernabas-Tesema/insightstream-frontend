import axios from 'axios'
import Cookies from 'js-cookie'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8081/insight/api/v1',
  withCredentials: true, // send cookies (refresh token)
})

let isRefreshing = false
let failedQueue: Array<{
  resolve: (value: unknown) => void
  reject: (reason?: unknown) => void
}> = []

function processQueue(error: unknown, token: string | null = null) {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) reject(error)
    else resolve(token)
  })
  failedQueue = []
}

// Request interceptor — attach access token
api.interceptors.request.use((config) => {
  const token = Cookies.get('access_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Response interceptor — auto-refresh on 401
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config

    const hasAccessToken = Boolean(Cookies.get('access_token'))
    const isAuthEndpoint = typeof originalRequest?.url === 'string' && originalRequest.url.includes('/auth/')

    if (error.response?.status === 401 && !originalRequest._retry) {
      // If the user is not authenticated (no access token), don't attempt refresh and don't force-redirect.
      // This avoids cases like visiting /signup and being bounced to /login because a public call returned 401.
      if (!hasAccessToken || isAuthEndpoint) {
        return Promise.reject(error)
      }

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject })
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`
            return api(originalRequest)
          })
          .catch((err) => Promise.reject(err))
      }

      originalRequest._retry = true
      isRefreshing = true

      try {
        const response = await axios.post(
          `${import.meta.env.VITE_API_URL || 'http://localhost:8081/insight/api/v1'}/auth/refresh`,
          {},
          { withCredentials: true }
        )
        const { access_token } = response.data
        Cookies.set('access_token', access_token, { expires: 1 / 24 })
        api.defaults.headers.common.Authorization = `Bearer ${access_token}`
        processQueue(null, access_token)
        return api(originalRequest)
      } catch (refreshError) {
        processQueue(refreshError, null)
        Cookies.remove('access_token')
        if (typeof window !== 'undefined') {
          const path = window.location.pathname
          if (path.startsWith('/dashboard') || path === '/onboarding') {
            window.location.href = '/login'
          }
        }
        return Promise.reject(refreshError)
      } finally {
        isRefreshing = false
      }
    }

    return Promise.reject(error)
  }
)

export default api
