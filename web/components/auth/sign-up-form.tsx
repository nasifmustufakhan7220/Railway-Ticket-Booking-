"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { AlertCircle, Lock, Mail, UserRound } from "lucide-react"

import { signUp } from "@/lib/auth-client"

import { AuthField, AuthPasswordField } from "./auth-field"
import { AuthIntro } from "./auth-shell"
import { AuthSubmitButton } from "./auth-submit-button"
import {
  PASSWORD_MIN_LENGTH,
  focusFirstError,
  isValidEmail,
} from "./validation"

type SignUpErrors = {
  name?: string
  email?: string
  password?: string
  confirmPassword?: string
}

const textLink =
  "rounded-sm font-medium text-rail-green underline decoration-rail-green/35 underline-offset-4 transition-colors hover:text-rail-forest hover:decoration-rail-forest/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rail-green"

export function SignUpForm() {
  const router = useRouter()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [errors, setErrors] = useState<SignUpErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  function validateName(value: string) {
    if (!value.trim()) {
      return "Enter your full name."
    }
  }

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
      return "Create a password."
    }

    if (value.length < PASSWORD_MIN_LENGTH) {
      return `Use at least ${PASSWORD_MIN_LENGTH} characters.`
    }
  }

  function validateConfirmPassword(value: string) {
    if (!value) {
      return "Re-enter your password."
    }

    if (value !== password) {
      return "Passwords do not match."
    }
  }

  function clearError(field: keyof SignUpErrors) {
    setErrors((current) =>
      current[field] ? { ...current, [field]: undefined } : current
    )
    setFormError(null)
  }

  function handleBlur(field: keyof SignUpErrors) {
    const validators: Record<keyof SignUpErrors, () => string | undefined> = {
      name: () => validateName(name),
      email: () => validateEmail(email),
      password: () => validatePassword(password),
      confirmPassword: () => validateConfirmPassword(confirmPassword),
    }

    setErrors((current) => ({ ...current, [field]: validators[field]() }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (isSubmitting) {
      return
    }

    const nextErrors: SignUpErrors = {
      name: validateName(name),
      email: validateEmail(email),
      password: validatePassword(password),
      confirmPassword: validateConfirmPassword(confirmPassword),
    }

    setErrors(nextErrors)

    if (
      nextErrors.name ||
      nextErrors.email ||
      nextErrors.password ||
      nextErrors.confirmPassword
    ) {
      focusFirstError([
        { id: "signup-name", error: nextErrors.name },
        { id: "signup-email", error: nextErrors.email },
        { id: "signup-password", error: nextErrors.password },
        {
          id: "signup-confirm-password",
          error: nextErrors.confirmPassword,
        },
      ])
      return
    }

    setFormError(null)
    setIsSubmitting(true)

    try {
      const { error } = await signUp.email({
        name: name.trim(),
        email: email.trim(),
        password,
      })

      if (error) {
        setFormError(
          "We couldn't create your account. If you already have one, sign in instead."
        )
        setIsSubmitting(false)
        return
      }

      router.replace("/")
      router.refresh()
    } catch {
      setFormError(
        "We couldn't reach the registration service. Check your connection and try again."
      )
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <AuthIntro
        title="Create your account"
        description="Create a passenger account to book intercity tickets and keep every confirmed journey in one place."
      />

      <form
        noValidate
        aria-busy={isSubmitting}
        onSubmit={handleSubmit}
        className="mt-9 space-y-5"
      >
        <AuthField
          id="signup-name"
          name="name"
          label="Full name"
          autoComplete="name"
          value={name}
          onChange={(value) => {
            setName(value)
            clearError("name")
          }}
          onBlur={() => handleBlur("name")}
          error={errors.name}
          leading={
            <UserRound
              aria-hidden="true"
              strokeWidth={1.75}
              className="size-4.5"
            />
          }
        />

        <AuthField
          id="signup-email"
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
          id="signup-password"
          name="password"
          label="Password"
          autoComplete="new-password"
          helper={`Use at least ${PASSWORD_MIN_LENGTH} characters.`}
          value={password}
          onChange={(value) => {
            setPassword(value)
            clearError("password")
            clearError("confirmPassword")
          }}
          onBlur={() => handleBlur("password")}
          error={errors.password}
          leading={
            <Lock aria-hidden="true" strokeWidth={1.75} className="size-4.5" />
          }
          visible={showPassword}
          onToggleVisibility={() => setShowPassword((visible) => !visible)}
        />

        <AuthPasswordField
          id="signup-confirm-password"
          name="confirmPassword"
          label="Confirm password"
          autoComplete="new-password"
          value={confirmPassword}
          onChange={(value) => {
            setConfirmPassword(value)
            clearError("confirmPassword")
          }}
          onBlur={() => handleBlur("confirmPassword")}
          error={errors.confirmPassword}
          leading={
            <Lock aria-hidden="true" strokeWidth={1.75} className="size-4.5" />
          }
          visible={showConfirmPassword}
          onToggleVisibility={() =>
            setShowConfirmPassword((visible) => !visible)
          }
        />

        {formError ? (
          <div
            id="signup-form-error"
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

        <AuthSubmitButton
          loading={isSubmitting}
          loadingText="Creating account…"
        >
          Create account
        </AuthSubmitButton>
      </form>

      <p className="mt-7 border-t border-rail-forest/10 pt-6 text-center font-ui text-[0.9375rem] leading-6 text-rail-ink/70">
        Already have a passenger account?{" "}
        <Link href="/login" className={textLink}>
          Sign in
        </Link>
      </p>
    </>
  )
}
