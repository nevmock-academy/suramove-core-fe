"use client"

import { cn } from "cn"
import { useState } from "react"
import { Eye, EyeOff } from "lucide-react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { startAuthSession } from "@/lib/auth-session"

export function LoginForm({
  className,
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false)
  const router = useRouter()

  function handleSubmit(event) {
    event.preventDefault()
    startAuthSession()
    router.replace("/")
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form className="p-6 md:p-8" onSubmit={handleSubmit}>
            <FieldGroup>
              <div className="flex flex-col items-center gap-2 text-center">
                <h1 className="text-2xl font-bold text-[#0018A1]">Welcome back!</h1>
                <p className="text-balance text-muted-foreground ">
                  Login to your Suramove account
                </p>
              </div>
              <Field>
                <FieldLabel 
                htmlFor="email"
                className="text-[#0018A1]"
                >Email
                </FieldLabel>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="example@gmail.com"
                  required
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel 
                    htmlFor="password"
                    className="text-[#0018A1]"
                  >
                    Password
                  </FieldLabel>
                </div>
                <div className="relative">
  <Input
    id="password"
    name="password"
    type={showPassword ? "text" : "password"}
    placeholder="Enter your password"
    required
    className="pr-10"
  />

  <button
    type="button"
    onClick={() => setShowPassword(!showPassword)}
    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
    aria-label={showPassword ? "Hide password" : "Show password"}
  >
    {showPassword ? (
      <EyeOff size={18} />
    ) : (
      <Eye size={18} />
    )}
  </button>
</div>
              </Field>
              <Field>
                <Button
                type="submit"
                className="bg-[#0026ff] text-white hover:bg-[#0018A1]"
                >
                  Login
                </Button>
              </Field>
              <Link
                href="/forgot-password"
                className="ml-auto text-sm underline-offset-2 hover:underline text-[#0018A1]"
              >
                Forgot your password?
              </Link>
            </FieldGroup>
          </form>
          <div className="relative hidden min-h-500px items-center justify-center bg-muted md:flex">
        <img
          src="/nevmock-logogram.png"
          alt="Nevmock Logo"
          className="h-auto w-auto max-h-[70%] max-w-[70%] object-contain"
        />
          </div>
        </CardContent>
      </Card>
      <FieldDescription className="px-6 text-center">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
        and <a href="#">Privacy Policy</a>.
      </FieldDescription>
    </div>
  )
}
