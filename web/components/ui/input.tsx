import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "border-input h-10 w-full min-w-0 rounded-lg border bg-white/70 px-3 py-2 font-ui text-sm text-rail-ink shadow-xs transition-[color,box-shadow,border-color] outline-none selection:bg-rail-green/20 selection:text-rail-forest placeholder:text-rail-ink/35 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "focus-visible:border-rail-green/60 focus-visible:ring-3 focus-visible:ring-rail-green/15",
        "aria-invalid:border-destructive aria-invalid:ring-destructive/20",
        className
      )}
      {...props}
    />
  )
}

export { Input }
