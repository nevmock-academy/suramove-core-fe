
"use client"

import { cn } from "cn"
import { useState } from "react"
import { Eye, EyeOff } from "lucide-react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { startAuthSession } from "@/lib/auth-session"
import Link from "next/link"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

/*const API_URL = "http://139.190.103.103/api/v1/auth/login"*/

export function LoginForm({ className, ...props }) {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const router = useRouter()

  function handleEmailChange(value) {
    setEmail(value)
    setErrors((prev) => ({ ...prev, email: "" }))
    setServerError("")
  }

  function handlePasswordChange(value) {
    setPassword(value)
    setErrors((prev) => ({ ...prev, password: "" }))
    setServerError("")
  }

  function validateForm() {
    const newErrors = {}

    if (!email.trim()) {
      newErrors.email = "Email wajib diisi !"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Format email tidak valid."
    }

    if (!password) {
      newErrors.password = "Kata sandi wajib diisi !"
    }

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }

  async function handleSubmit(event) {
    event.preventDefault()

    setServerError("")

    if (!validateForm()) return

    setIsLoading(true)

    /*try {
    
      const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "ngrok-skip-browser-warning": "true",
      },
      credentials: "include",
      body: JSON.stringify({
        email: email.trim(),
        password,
      }),
    })

    let data = {}

    try {
      data = await response.json()
    } catch {
      data = {}
    }

    if (!response.ok) {
      if (response.status === 401 || response.status === 403) {
        throw new Error("Email atau password salah.")
      }

      if (response.status === 429) {
        throw new Error(
          "Terlalu banyak percobaan login. Coba lagi nanti."
        )
      }

      if (response.status >= 500) {
        throw new Error(
          "Server sedang mengalami gangguan. Coba lagi nanti."
        )
      }

      throw new Error(
        typeof data.message === "string"
          ? data.message
          : "Login gagal. Periksa kembali data kamu."
      )
    }
    */

    // Login tanpa API
  try{
    
startAuthSession()

router.replace("/dashboard")

 } catch (error) {
      console.error("Login error:", error)
      setServerError(
        error.message || "Terjadi kesalahan. Silakan coba lagi."
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="mx-auto w-full max-w-md overflow-hidden ">
        <CardContent className="mx-auto w-full grid p-0">
          <form
            className="max-w-md p-6 md:p-8"
            onSubmit={handleSubmit}
            noValidate
          >
            <FieldGroup>
              <div className="flex flex-col items-center gap-2 text-center">
                <h1 className="text-2xl font-bold text-[#0018A1]">
                  Selamat Datang di Suramove!
                </h1>

                <p className="text-balance text-muted-foreground">
                  Masuk dengan akun anda
                </p>
              </div>

              {/* EMAIL */}
              <Field>
                <FieldLabel
                  htmlFor="email"
                  className="text-[#0018A1]"
                >
                  Email
                </FieldLabel>

                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="contoh@gmail.com"
                  value={email}
                  onChange={(e) => handleEmailChange(e.target.value)}
                  disabled={isLoading}
                  aria-invalid={!!errors.email}
                  className={errors.email ? "border-red-500" : ""}
                />

                {errors.email && (
                  <p className="text-sm text-red-500">
                    {errors.email}
                  </p>
                )}
              </Field>

              {/* PASSWORD */}
              <Field>
                <FieldLabel
                  htmlFor="password"
                  className="text-[#0018A1]"
                >
                  Kata Sandi
                </FieldLabel>

                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Masukkan kata sandi anda"
                    value={password}
                    onChange={(e) =>
                      handlePasswordChange(e.target.value)
                    }
                    disabled={isLoading}
                    aria-invalid={!!errors.password}
                    className={cn(
                      "pr-10",
                      errors.password && "border-red-500"
                    )}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>

                {errors.password && (
                  <p className="text-sm text-red-500">
                    {errors.password}
                  </p>
                )}
              </Field>

              {/* SERVER ERROR */}
              {serverError && (
                <div
                  role="alert"
                  className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-600"
                >
                  {serverError}
                </div>
              )}

              {/* LOGIN BUTTON */}
              <Field>
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="bg-[#0026ff] text-white hover:bg-[#0018A1]"
                >
                  {isLoading ? "Sedang masuk..." : "Masuk"}
                </Button>
              </Field>

              {/* FORGOT PASSWORD */}
              <Link
                href="/forgot-password"
                className="ml-auto text-sm underline-offset-2 hover:underline text-[#0018A1]"
              >
                Lupa password?
              </Link>
            </FieldGroup>
          </form>

        </CardContent>
      </Card>
    </div>
  )
}

