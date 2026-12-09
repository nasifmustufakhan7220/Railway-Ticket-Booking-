"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { AlertCircle, Lock, Mail } from "lucide-react"

import { signIn } from "@/lib/auth-client"

import { AuthField, AuthPasswordField } from "./auth-field"
import { AuthIntro } from "./auth-shell"
import { AuthSubmitButton } from "./auth-submit-button"
import { focusFirstError, isValidEmail } from "./validation"

type SignInErrors = {
  email?: string
  password?: string
}

const textLink =
  "rounded-sm font-medium text-rail-green underline decoration-rail-green/35 underline-offset-4 transition-colors hover:text-rail-forest hover:decoration-rail-forest/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rail-green"

function getSafeNextPath(value: string | null) {
  if (!value) {
    return "/"
  }

  if (!value.startsWith("/") || value.startsWith("//")) {
    return "/"
  }

  return value
}

export function SignInForm() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<SignInErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  function validateEmail(value: string) {
    if (!value.trim()) {
      return "Enter your email address."
    }

    if (!isValidEmail(value)) {
      return "Enter a valid email address."
    }
  }

  function validatePassword(value: string) {
    if (!value) {
      return "Enter your password."
    }
  }

  function clearError(field: keyof SignInErrors) {
    setErrors((current) =>
      current[field] ? { ...current, [field]: undefined } : current
    )
    setFormError(null)
  }

  function handleBlur(field: keyof SignInErrors) {
    const message =
      field === "email" ? validateEmail(email) : validatePassword(password)

    setErrors((current) => ({ ...current, [field]: message }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (isSubmitting) {
      return
    }

    const nextErrors: SignInErrors = {
      email: validateEmail(email),
      password: validatePassword(password),
    }

    setErrors(nextErrors)

    if (nextErrors.email || nextErrors.password) {
      focusFirstError([
        { id: "signin-email", error: nextErrors.email },
        { id: "signin-password", error: nextErrors.password },
      ])
      return
    }

    setFormError(null)
    setIsSubmitting(true)

    try {
      const { error } = await signIn.email({
        email: email.trim(),
        password,
      })

      if (error) {
        setFormError(
          "We couldn't sign you in. Check your email and password, then try again."
        )
        setIsSubmitting(false)
        return
      }

      const nextPath = getSafeNextPath(
        new URLSearchParams(window.location.search).get("next")
      )

      router.replace(nextPath)
      router.refresh()
    } catch {
      setFormError(
        "We couldn't reach the sign-in service. Check your connection and try again."
      )
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <AuthIntro
        title="Welcome back"
        description="Sign in to book intercity tickets and keep every journey in one place."
      />

      <form
        noValidate
        aria-busy={isSubmitting}
        onSubmit={handleSubmit}
        className="mt-9 space-y-5"
      >
        <AuthField
          id="signin-email"
          name="email"
          label="Email address"
          type="email"
          autoComplete="email"
          inputMode="email"
          value={email}
          onChange={(value) => {
            setEmail(value)
            clearError("email")
          }}
          onBlur={() => handleBlur("email")}
          error={errors.email}
          leading={
            <Mail aria-hidden="true" strokeWidth={1.75} className="size-4.5" />
          }
        />

        <AuthPasswordField
          id="signin-password"
          name="password"
          label="Password"
          autoComplete="current-password"
          value={password}
          onChange={(value) => {
            setPassword(value)
            clearError("password")
          }}
          onBlur={() => handleBlur("password")}
          error={errors.password}
          leading={
            <Lock aria-hidden="true" strokeWidth={1.75} className="size-4.5" />
          }
          visible={showPassword}
          onToggleVisibility={() => setShowPassword((visible) => !visible)}
        />

        {formError ? (
          <div
            id="signin-form-error"
            role="alert"
            className="flex items-start gap-2.5 rounded-lg border border-destructive/20 bg-destructive/5 px-3.5 py-3 font-ui text-[0.875rem] leading-6 text-destructive"
          >
            <AlertCircle
              aria-hidden="true"
              strokeWidth={1.9}
              className="mt-1 size-4 shrink-0"
            />
            <p>{formError}</p>
          </div>
        ) : null}

        <AuthSubmitButton loading={isSubmitting} loadingText="Signing in…">
          Sign in
        </AuthSubmitButton>
      </form>

      <p className="mt-7 border-t border-rail-forest/10 pt-6 text-center font-ui text-[0.9375rem] leading-6 text-rail-ink/70">
        New to Bangladesh Railway?{" "}
        <Link href="/signup" className={textLink}>
          Create an account
        </Link>
      </p>
    </>
  )
}
