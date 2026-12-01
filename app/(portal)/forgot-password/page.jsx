
"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Mail } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Field, FieldLabel } from "@/components/ui/field"

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()

    const params = new URLSearchParams({ email })
    window.location.href = `/verify-otp?${params.toString()}`
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-6">
      <Card className="w-full max-w-md border-none shadow-lg">
        <CardContent className="p-8">

          <div className="mb-8 flex flex-col items-center text-center">
            

            <h1 className="text-2xl font-bold text-[#0018A1]">
              Forgot Password?
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Enter your registered email address.
              We will send you a verification code.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            <Field>
              <FieldLabel htmlFor="email" className="text-[#0018A1]">
                Email Address
              </FieldLabel>

              <Input
                id="email"
                type="email"
                placeholder="example@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </Field>

            <Button
              type="submit"
              className="w-full bg-[#0026ff] text-white hover:bg-[#0018A1]"
            >
              Send OTP
            </Button>

          </form>

          <div className="mt-6 text-center">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 text-sm text-[#0018A1] hover:underline"
            >
              <ArrowLeft size={16} />
              Back to Login
            </Link>
          </div>

        </CardContent>
      </Card>
    </div>
  )
}
