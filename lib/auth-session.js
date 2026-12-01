"use client"

import { useSyncExternalStore } from "react"

const AUTH_SESSION_KEY = "suramove-authenticated"
const AUTH_SESSION_CHANGE_EVENT = "suramove-auth-session-change"

function subscribeToAuthSession(callback) {
  window.addEventListener(AUTH_SESSION_CHANGE_EVENT, callback)
  return () => window.removeEventListener(AUTH_SESSION_CHANGE_EVENT, callback)
}

function getAuthSessionSnapshot() {
  return window.sessionStorage.getItem(AUTH_SESSION_KEY) === "true"
}

function getServerSnapshot() {
  return false
}

function subscribeToHydration() {
  return () => {}
}

function getHydrationSnapshot() {
  return true
}

export function useAuthSession() {
  return useSyncExternalStore(
    subscribeToAuthSession,
    getAuthSessionSnapshot,
    getServerSnapshot
  )
}

export function useIsHydrated() {
  return useSyncExternalStore(
    subscribeToHydration,
    getHydrationSnapshot,
    getServerSnapshot
  )
}

export function startAuthSession() {
  window.sessionStorage.setItem(AUTH_SESSION_KEY, "true")
  window.dispatchEvent(new Event(AUTH_SESSION_CHANGE_EVENT))
}
