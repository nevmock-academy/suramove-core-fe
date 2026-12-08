"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Field, FieldLabel } from "@/components/ui/field"
import { apiFetch } from "@/lib/api"

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const router = useRouter()

  async function handleSubmit(e) {
    e.preventDefault()
    setError("")

    if (!email.trim()) {
      setError("Email wajib diisi!")
      return
    }

    setLoading(true)

    try {
      const response = await apiFetch("/auth/forgotpassword", {
        method: "POST",
        skipAuth: true,
        body: JSON.stringify({ email: email.trim() }),
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(data.message || "Gagal mengirim kode OTP.")
      }

      const forgotToken = data.data?.forgot_token || data.forgot_token
      if (forgotToken) {
        sessionStorage.setItem("forgotToken", forgotToken)
      }

      sessionStorage.setItem("resetEmail", email.trim())

      router.push("/verify-otp")
    } catch (err) {
      console.error("Forgot password error:", err)
      setError(
        err instanceof TypeError
          ? "Tidak dapat terhubung ke server."
          : err.message
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-6">
      <Card className="w-full max-w-md border-none shadow-lg">
        <CardContent className="p-8">
          <div className="mb-8 flex flex-col items-center text-center">
            <h1 className="text-2xl font-bold text-[#0018A1]">
              Lupa Kata Sandi?
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Masukkan email yang terdaftar untuk mengirim kode verifikasi.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Field>
              <FieldLabel htmlFor="email" className="text-[#0018A1]">
                Email
              </FieldLabel>
              <Input
                id="email"
                type="email"
                placeholder="Masukkan email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setError("")
                }}
                disabled={loading}
                required
              />
            </Field>

            {error && (
              <p role="alert" className="text-sm text-red-500">
                {error}
              </p>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-[#0026ff] text-white hover:bg-[#0018A1]"
            >
              {loading ? "Mengirim..." : "Kirim kode OTP"}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 text-sm text-[#0018A1] hover:underline"
            >
              <ArrowLeft size={16} />
              Kembali ke Halaman Masuk
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}