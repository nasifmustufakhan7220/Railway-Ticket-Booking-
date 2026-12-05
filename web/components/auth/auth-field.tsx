import type { ReactNode } from "react"
import { AlertCircle, Eye, EyeOff } from "lucide-react"

import { cn } from "@/lib/utils"

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rail-green"

type AuthFieldProps = {
  id: string
  name: string
  label: string
  value: string
  leading: ReactNode
  onChange: (value: string) => void
  onBlur?: () => void
  type?: "text" | "email" | "password"
  autoComplete?: string
  inputMode?: "text" | "email"
  placeholder?: string
  helper?: string
  error?: string
  trailing?: ReactNode
  disabled?: boolean
}

export function AuthField({
  id,
  name,
  label,
  value,
  leading,
  onChange,
  onBlur,
  type = "text",
  autoComplete,
  inputMode,
  placeholder,
  helper,
  error,
  trailing,
  disabled = false,
}: AuthFieldProps) {
  const errorId = `${id}-error`
  const helperId = `${id}-helper`
  const describedBy = error ? errorId : helper ? helperId : undefined

  return (
    <div>
      <label
        htmlFor={id}
        className="block font-ui text-[0.875rem] font-medium text-rail-forest"
      >
        {label}
      </label>

      <div className="relative mt-2">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-rail-forest/40"
        >
          {leading}
        </span>

        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onBlur={onBlur}
          autoComplete={autoComplete}
          inputMode={inputMode}
          placeholder={placeholder}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          disabled={disabled}
          spellCheck={false}
          className={cn(
            "h-12 w-full rounded-lg border border-rail-forest/18 bg-white pl-11 font-ui text-[1rem] leading-6 text-rail-ink shadow-[0_1px_2px_rgba(16,61,48,0.04)] outline-none transition-[border-color,box-shadow] placeholder:text-rail-ink/35 hover:border-rail-forest/30 focus:border-rail-green focus:ring-2 focus:ring-rail-green/20 focus:ring-inset disabled:cursor-not-allowed disabled:bg-rail-cream/70 disabled:text-rail-ink/50 aria-invalid:border-destructive/70 aria-invalid:hover:border-destructive/80 aria-invalid:focus:border-destructive aria-invalid:focus:ring-destructive/15",
            trailing ? "pr-12" : "pr-4"
          )}
        />

        {trailing ? (
          <span className="absolute inset-y-0 right-1.5 flex items-center">
            {trailing}
          </span>
        ) : null}
      </div>

      {error ? (
        <p
          id={errorId}
          className="mt-2 flex items-start gap-1.5 font-ui text-[0.8125rem] leading-5 text-destructive"
        >
          <AlertCircle
            aria-hidden="true"
            strokeWidth={1.9}
            className="mt-0.5 size-3.5 shrink-0"
          />
          <span>{error}</span>
        </p>
      ) : helper ? (
        <p
          id={helperId}
          className="mt-2 font-ui text-[0.8125rem] leading-5 text-rail-ink/70"
        >
          {helper}
        </p>
      ) : null}
    </div>
  )
}

export function AuthPasswordField({
  id,
  name,
  label,
  value,
  leading,
  onChange,
  onBlur,
  autoComplete,
  placeholder,
  helper,
  error,
  visible,
  onToggleVisibility,
  disabled,
}: Omit<AuthFieldProps, "type" | "trailing" | "inputMode"> & {
  visible: boolean
  onToggleVisibility: () => void
}) {
  return (
    <AuthField
      id={id}
      name={name}
      label={label}
      value={value}
      leading={leading}
      onChange={onChange}
      onBlur={onBlur}
      type={visible ? "text" : "password"}
      autoComplete={autoComplete}
      placeholder={placeholder}
      helper={helper}
      error={error}
      disabled={disabled}
      trailing={
        <button
          type="button"
          onClick={onToggleVisibility}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          className={cn(
            "grid size-9 place-items-center rounded-md text-rail-forest/55 transition-colors hover:bg-rail-cream hover:text-rail-forest",
            focusRing
          )}
        >
          {visible ? (
            <EyeOff aria-hidden="true" strokeWidth={1.75} className="size-4.5" />
          ) : (
            <Eye aria-hidden="true" strokeWidth={1.75} className="size-4.5" />
          )}
        </button>
      }
    />
  )
}
