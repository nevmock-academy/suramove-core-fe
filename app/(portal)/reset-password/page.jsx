"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Eye, EyeOff } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Field, FieldLabel } from "@/components/ui/field"
import { apiFetch } from "@/lib/api"

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("")
  const [passwordConfirmation, setPasswordConfirmation] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const router = useRouter()

  async function handleSubmit(e) {
    e.preventDefault()
    setError("")

    if (password.length < 8) {
      setError("Password minimal 8 karakter.")
      return
    }

    if (password !== passwordConfirmation) {
      setError("Konfirmasi password tidak cocok.")
      return
    }

    setLoading(true)

    try {
      const resetToken = sessionStorage.getItem("resetToken")

      if (!resetToken) {
        throw new Error("Sesi reset password tidak valid. Silakan ulangi proses.")
      }

      const response = await apiFetch("/auth/resetpassword", {
        method: "POST",
        skipAuth: true,
        headers: {
          Authorization: `Bearer ${resetToken}`,
        },
        body: JSON.stringify({
          password,
          password_confirmation: passwordConfirmation,
        }),
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          sessionStorage.removeItem("resetToken")
        }
        throw new Error(data.message || "Gagal memperbarui password.")
      }

      sessionStorage.removeItem("resetEmail")
      sessionStorage.removeItem("forgotToken")
      sessionStorage.removeItem("resetToken")

      router.replace("/login?reset=success")
    } catch (err) {
      console.error("Reset password error:", err)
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
              Atur Ulang Kata Sandi
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Buat kata sandi baru untuk akun Anda.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Field>
              <FieldLabel htmlFor="password" className="text-[#0018A1]">
                Kata Sandi Baru
              </FieldLabel>
              <div className="relative">
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Masukkan kata sandi baru"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={loading}
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                  aria-label="Toggle new password visibility"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </Field>

            <Field>
              <FieldLabel
                htmlFor="passwordConfirmation"
                className="text-[#0018A1]"
              >
                Konfirmasi Kata Sandi Baru
              </FieldLabel>
              <div className="relative">
                <Input
                  id="passwordConfirmation"
                  name="passwordConfirmation"
                  type={showConfirm ? "text" : "password"}
                  placeholder="Ulangi kata sandi baru"
                  value={passwordConfirmation}
                  onChange={(e) => setPasswordConfirmation(e.target.value)}
                  required
                  disabled={loading}
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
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
              {loading ? "Mengatur Ulang..." : "Simpan & masuk"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}