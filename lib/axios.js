import axios from "axios"

export const api = axios.create({
  baseURL: "/api",
  withCredentials: true,
})

let accessToken = null

export function setAccessToken(token) {
  accessToken = token
}

api.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`
  }
  return config
})

const NO_RETRY_URLS = ["/v1/auth/login", "/v1/auth/refresh", "/v1/auth/logout"]
let refreshRequest = null

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const request = error.config
    const isUnauthorized = error.response?.status === 401
    const canRetry = !request._retry && !NO_RETRY_URLS.includes(request.url)

    if (!isUnauthorized || !canRetry) {
      throw error
    }

    request._retry = true

    try {
      refreshRequest ??= api.post("/v1/auth/refresh").finally(() => {
        refreshRequest = null
      })
      const response = await refreshRequest
      setAccessToken(response.data.data.token)
      return api(request)
    } catch (refreshError) {
      setAccessToken(null)
      throw refreshError
    }
  }
)
