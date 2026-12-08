import { getAccessToken, startAuthSession, clearAuthSession, getUser } from "./auth-session"

export const API_BASE = "/api/v1"

let refreshPromise = null

async function refreshAccessToken() {
  if (refreshPromise) return refreshPromise

  refreshPromise = (async () => {
    try {
      const res = await fetch(`${API_BASE}/auth/refresh`, {
        method: "POST",
        credentials: "include", 
      })
      
      if (!res.ok) return null

      const json = await res.json()
      const newToken = json.data?.token 
      
      if (newToken) {
        startAuthSession(newToken, getUser() || {})
        return newToken
      }
      return null
    } catch {
      return null
    } finally {
      refreshPromise = null
    }
  })()

  return refreshPromise
}

export async function apiFetch(path, options = {}) {
  const { skipAuth, headers, ...rest } = options

  const makeRequest = async (token) => {
    return fetch(`${API_BASE}${path}`, {
      ...rest,
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...headers,
      },
    })
  }

  const token = skipAuth ? null : getAccessToken()
  let res = await makeRequest(token)

  if (res.status === 401 && !skipAuth) {
    const newToken = await refreshAccessToken()
    if (newToken) {
      res = await makeRequest(newToken)
    } else {
      clearAuthSession()
      if (typeof window !== "undefined" && !location.pathname.includes("/login")) {
        location.href = "/login"
      }
      throw new Error("Sesi berakhir, silakan login ulang.")
    }
  }

  return res
}