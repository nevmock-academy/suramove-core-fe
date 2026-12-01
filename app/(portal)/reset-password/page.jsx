
"use client"

import { useState } from "react"
import Link from "next/link"
import { Eye, EyeOff, Lock } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Field, FieldLabel } from "@/components/ui/field"

export default function ResetPasswordPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()

    const form = e.currentTarget
    const password = form.password.value
    const confirmPassword = form.confirmPassword.value

    if (password !== confirmPassword) {
      alert("Password tidak cocok!")
      return
    }

    alert("Password berhasil diperbarui!")
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-6">
      <Card className="w-full max-w-md border-none shadow-lg">
        <CardContent className="p-8">

          <div className="mb-8 flex flex-col items-center text-center">
            <div className="mb-4 rounded-full bg-blue-100 p-4 text-[#0018A1]">
              <Lock size={30} />
            </div>

            <h1 className="text-2xl font-bold text-[#0018A1]">
              Reset Password
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Create a new password for your account.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            <Field>
              <FieldLabel htmlFor="password" className="text-[#0018A1]">
                New Password
              </FieldLabel>

              <div className="relative">
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter new password"
                  minLength={8}
                  required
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
              <FieldLabel htmlFor="confirmPassword" className="text-[#0018A1]">
                Confirm Password
              </FieldLabel>

              <div className="relative">
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirm ? "text" : "password"}
                  placeholder="Confirm new password"
                  minLength={8}
                  required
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

            <Button
              type="submit"
              className="w-full bg-[#0026ff] text-white hover:bg-[#0018A1]"
            >
              Reset Password
            </Button>

          </form>

          <div className="mt-6 text-center">
            <Link
              href="/login"
              className="text-sm text-[#0018A1] hover:underline"
            >
              Back to Login
            </Link>
          </div>

        </CardContent>
      </Card>
    </div>
  )
}
