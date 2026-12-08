"use client"

import { useState, useEffect } from "react"

const TOKEN_KEY = "accessToken"
const USER_KEY = "user"


export function useAuthSession() {
  const [session, setSession] = useState(null)

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY)
    const userStr = localStorage.getItem(USER_KEY)
    
    if (token) {
      setSession({
        token,
        user: userStr ? JSON.parse(userStr) : null,
        isAuthenticated: true
      })
    } else {
      setSession({ isAuthenticated: false })
    }
  }, [])

  return session
}

export function useIsHydrated() {
  const [isHydrated, setIsHydrated] = useState(false)
  
  useEffect(() => {
    setIsHydrated(true)
  }, [])

  return isHydrated
}

export function startAuthSession(token, user) {
  localStorage.setItem(TOKEN_KEY, token)
  localStorage.setItem(USER_KEY, JSON.stringify(user))
  
  document.cookie = "has_session=1; path=/; max-age=604800; SameSite=Lax"
}

export function getAccessToken() {
  if (typeof window === "undefined") return null
  return localStorage.getItem(TOKEN_KEY)
}

export function getUser() {
  if (typeof window === "undefined") return null
  const user = localStorage.getItem(USER_KEY)
  return user ? JSON.parse(user) : null
}

export function clearAuthSession() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
  document.cookie = "has_session=; path=/; max-age=0"
}

export function isAuthenticated() {
  return !!getAccessToken()
}