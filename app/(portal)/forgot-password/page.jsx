
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Field, FieldLabel } from "@/components/ui/field"

/*const API_URL = "http://139.190.103.103/api/v1/auth/forgotpassword"*/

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

   /* try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "true",
        },
        credentials: "include",
        body: JSON.stringify({
          email: email.trim(),
        }),
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(
          data.message || "Gagal mengirim kode OTP."
        )
      }

      const params = new URLSearchParams({ email })
      router.push(`/verify-otp?${params.toString()}`)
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
  }*/

  try {
    // kirim OTP tanpa API
    const params = new URLSearchParams({
      email: email.trim(),
    })

    router.push(`/verify-otp?${params.toString()}`)
  } catch (err) {
    console.error("Forgot password error:", err)
    setError("Terjadi kesalahan. Silakan coba lagi.")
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
              Masukkan alamat email yang terdaftar.
              Kami akan mengirimkan kode verifikasi.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Field>
              <FieldLabel htmlFor="email" className="text-[#0018A1]">
                Alamat Email
              </FieldLabel>

              <Input
                id="email"
                type="email"
                placeholder="contoh@gmail.com"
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
              {loading ? "Mengirim..." : "Kirim Kode OTP"}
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