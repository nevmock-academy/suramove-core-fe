
"use client"

import { useState, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, ShieldCheck } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Field, FieldLabel } from "@/components/ui/field"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
/*const API_URL = "http://139.190.103.103/api/v1/auth/verifyotp"
const RESET_TOKEN_KEY = "suramove-password-reset-token"*/

function getResetToken(data) {
  return (
    data?.resetToken ||
    data?.reset_token ||
    data?.data?.resetToken ||
    data?.data?.reset_token ||
    ""
  )
}

function VerifyOTPForm() {
  const [otp, setOtp] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const router = useRouter()
  const searchParams = useSearchParams()

  const email = searchParams.get("email") || ""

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

    /*try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "true",
        },
        credentials: "include",
        body: JSON.stringify({
          email,
          otp,
        }),
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(
          data.message || "Kode OTP tidak valid atau sudah kedaluwarsa."
        )
      }

      const resetToken = getResetToken(data)

      if (resetToken) {
        window.sessionStorage.setItem(RESET_TOKEN_KEY, resetToken)
      } else {
        window.sessionStorage.removeItem(RESET_TOKEN_KEY)
      }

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
  }*/
 try {
      // verifikasi OTP tanpa API
      if (otp === "123456") {
        router.push("/reset-password")
      } else {
        setError("Kode OTP tidak valid. Gunakan 123456.")
      }
    } catch (err) {
      console.error("Verify OTP error:", err)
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
              Verifikasi Kode OTP
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Masukkan 6-digit kode OTP yang dikirim ke email anda :
            </p>

            <p className="mt-1 font-medium text-[#0018A1]">
              {email || "your email address"}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Field>
              <FieldLabel htmlFor="otp" className="text-[#0018A1]">
                Kode Verifikasi
              </FieldLabel>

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

          <div className="mt-6 text-center">
            <Link
              href="/forgot-password"
              className="inline-flex items-center gap-2 text-sm text-[#0018A1] hover:underline"
            >
              <ArrowLeft size={16} />
              Kembali ke Halaman Lupa Kata Sandi
            </Link>
          </div>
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
