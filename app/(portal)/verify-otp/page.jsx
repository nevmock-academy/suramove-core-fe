
"use client"

import { useState } from "react"
import { Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, ShieldCheck } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Field, FieldLabel } from "@/components/ui/field"

function VerifyOTPForm() {
  const [otp, setOtp] = useState("")
  const router = useRouter()
  const searchParams = useSearchParams()

  const email = searchParams.get("email") || ""

  const handleSubmit = (e) => {
    e.preventDefault()

    if (otp.length !== 6) {
      alert("Please enter the 6-digit OTP code.")
      return
    }

    // Simulasi verifikasi OTP frontend
    router.push("/reset-password")
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-6">
      <Card className="w-full max-w-md border-none shadow-lg">
        <CardContent className="p-8">

          <div className="mb-8 flex flex-col items-center text-center">
            <div className="mb-4 rounded-full bg-blue-100 p-4 text-[#0018A1]">
              <ShieldCheck size={30} />
            </div>

            <h1 className="text-2xl font-bold text-[#0018A1]">
              Verify Your Email
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Enter the 6-digit verification code sent to:
            </p>

            <p className="mt-1 font-medium text-[#0018A1]">
              {email || "your email address"}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Field>
              <FieldLabel htmlFor="otp" className="text-[#0018A1]">
                Verification Code
              </FieldLabel>

              <Input
                id="otp"
                type="text"
                inputMode="numeric"
                placeholder="Enter 6-digit code"
                maxLength={6}
                value={otp}
                onChange={(e) =>
                  setOtp(e.target.value.replace(/\D/g, ""))
                }
                className="text-center text-xl tracking-[0.5em]"
                required
              />
            </Field>

            <Button
              type="submit"
              className="w-full bg-[#0026ff] text-white hover:bg-[#0018A1]"
            >
              Verify OTP
            </Button>
          </form>

          <div className="mt-6 text-center">
            <Link
              href="/forgot-password"
              className="inline-flex items-center gap-2 text-sm text-[#0018A1] hover:underline"
            >
              <ArrowLeft size={16} />
              Back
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
