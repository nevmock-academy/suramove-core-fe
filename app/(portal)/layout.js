"use client"

import { useEffect } from "react"
import { usePathname, useRouter } from "next/navigation"

import { AppSidebar } from "@/components/app-shell/app-sidebar"
import { SiteHeader } from "@/components/app-shell/site-header"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { useAuthSession, useIsHydrated } from "@/lib/auth-session"

const publicRoutes = new Set([
  "/login",
  "/login-page",
  "/forgot-password",
  "/verify-otp",
  "/reset-password",
])

const fullBleedRoutes = new Set(["/pantau-cctv"])

export default function PortalLayout({ children }) {
  const pathname = usePathname()
  const router = useRouter()
  
  const session = useAuthSession()
  const isHydrated = useIsHydrated()

  const isAuthenticated = session?.isAuthenticated === true

  const isPublicRoute = publicRoutes.has(pathname)
  const isLoginRoute = pathname === "/login" || pathname === "/login-page"
  const isFixedPage = pathname === "/profil"

  useEffect(() => {
    if (!isHydrated) {
      return
    }

    if (isLoginRoute && isAuthenticated) {
      router.replace("/dashboard")
      return
    }

    if (!isPublicRoute && !isAuthenticated) {
      router.replace("/login")
    }
  }, [isAuthenticated, isHydrated, isLoginRoute, isPublicRoute, router])

  if (isPublicRoute) {
    return children
  }

  if (!isHydrated || !isAuthenticated) {
    return null
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <SiteHeader />
        {fullBleedRoutes.has(pathname) ? (
          children
        ) : (
          <div className={isFixedPage ? "mx-auto flex w-full max-w-6xl flex-1 min-h-0 flex-col overflow-hidden p-6" : "mx-auto flex w-full max-w-6xl flex-col gap-8 p-6"}>
            {children}
          </div>
        )}
      </SidebarInset>
    </SidebarProvider>
  )
}