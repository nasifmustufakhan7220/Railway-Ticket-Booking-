import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

export function SearchField({
  id,
  label,
  leading,
  children,
  className,
  error,
}: {
  id: string
  label: string
  leading: ReactNode
  children: ReactNode
  className?: string
  error?: string
}) {
  const errorId = `${id}-error`

  return (
    <div
      className={cn(
        "group flex min-h-20 items-center rounded-xl px-4 py-3 transition-[background-color,box-shadow] focus-within:bg-rail-cream/80 focus-within:ring-2 focus-within:ring-rail-green focus-within:ring-inset hover:bg-rail-cream/50",
        error &&
          "bg-red-50/60 ring-2 ring-red-500/35 ring-inset focus-within:ring-red-500/55",
        className
      )}
    >
      <div className="flex min-w-0 flex-1 items-center gap-3">
        {leading}
        <div className="min-w-0 flex-1">
          <label
            htmlFor={id}
            className={cn(
              "block text-[0.75rem] leading-none font-medium text-rail-ink/70 transition-colors group-focus-within:text-rail-forest group-hover:text-rail-ink/80",
              error && "text-red-800/80"
            )}
          >
            {label}
          </label>
          <div className="mt-1.5">{children}</div>
          {error ? (
            <p
              id={errorId}
              role="alert"
              className="mt-1.5 text-[0.6875rem] leading-4 font-medium text-red-700"
            >
              {error}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  )
}
