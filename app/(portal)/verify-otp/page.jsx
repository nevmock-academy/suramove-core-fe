"use client"

import { useState, Suspense } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import { Field, FieldLabel } from "@/components/ui/field"
import { apiFetch } from "@/lib/api"

function VerifyOTPForm() {
  const [otp, setOtp] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const router = useRouter()
  const email = typeof window !== "undefined" ? sessionStorage.getItem("resetEmail") : ""

  async function handleSubmit(e) {
    e.preventDefault()
    setError("")

    if (!email) {
      setError("Email tidak ditemukan. Silakan ulangi proses.")
      return
    }

    if (otp.length !== 6) {
      setError("Masukkan kode OTP 6 digit.")
      return
    }

    setLoading(true)

    try {
      const response = await apiFetch("/auth/verifyotp", {
        method: "POST",
        skipAuth: true,
        body: JSON.stringify({ email, otp }),
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(
          data.message || "Kode OTP tidak valid atau sudah kedaluwarsa."
        )
      }

      const resetToken = data.data?.reset_token || data.reset_token

      if (!resetToken) {
        throw new Error("Token reset tidak ditemukan dalam response.")
      }

      sessionStorage.setItem("resetToken", resetToken)

      router.push("/reset-password")
    } catch (err) {
      console.error("Verify OTP error:", err)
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
              Verifikasi OTP
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Masukkan 6 digit kode yang kami kirimkan ke 
            </p>
            <p className="mt-1 font-medium text-[#0018A1]">
              {email || "email tidak ditemukan"}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Field>

              <InputOTP
                maxLength={6}
                value={otp}
                onChange={(value) => {
                  setOtp(value.replace(/\D/g, ""))
                  setError("")
                }}
                disabled={loading}
                inputMode="numeric"
                pattern="^[0-9]+$"
              >
                <InputOTPGroup className="mx-auto">
                  {Array.from({ length: 6 }, (_, index) => (
                    <InputOTPSlot
                      key={index}
                      index={index}
                      className="h-12 w-12 text-lg border-[#0018A1]"
                    />
                  ))}
                </InputOTPGroup>
              </InputOTP>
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
              {loading ? "Memverifikasi..." : "Verifikasi Kode OTP"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default function VerifyOTPPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <VerifyOTPForm />
    </Suspense>
  )
}