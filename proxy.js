import { NextResponse } from "next/server"

export function proxy(req) {
  const { pathname } = req.nextUrl
  const hasSession = req.cookies.get("has_session")?.value === "1"

  const isProtected = pathname.startsWith("/dashboard") || pathname.startsWith("/profile")
  const isAuthPage = pathname === "/login" || pathname === "/forgot-password" || pathname === "/verify-otp" || pathname === "/reset-password"

  if (isProtected && !hasSession) {
    const url = req.nextUrl.clone()
    url.pathname = "/login"
    return NextResponse.redirect(url)
  }

  if (pathname === "/login" && hasSession) {
    const url = req.nextUrl.clone()
    url.pathname = "/dashboard"
    return NextResponse.redirect(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}