import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

export function FieldLeading({
  children,
  tone = "green",
}: {
  children: ReactNode
  tone?: "green" | "orange"
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-8 shrink-0 place-items-center rounded-full border bg-rail-cream/70",
        tone === "orange"
          ? "border-rail-orange/30 text-rail-orange"
          : "border-rail-forest/12 text-rail-green"
      )}
    >
      {children}
    </span>
  )
}
