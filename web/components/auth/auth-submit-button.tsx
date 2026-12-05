import type { ReactNode } from "react"
import { LoaderCircle } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function AuthSubmitButton({
  loading,
  children,
  loadingText,
}: {
  loading: boolean
  children: ReactNode
  loadingText: string
}) {
  return (
    <button
      type="submit"
      disabled={loading}
      aria-busy={loading}
      className={cn(
        buttonVariants(),
        "h-12 w-full gap-2.5 rounded-lg bg-rail-green px-5 font-ui text-[0.9375rem] font-semibold text-rail-cream shadow-[0_12px_26px_-16px_rgba(16,61,48,0.85)] transition-[background-color,box-shadow,transform] hover:-translate-y-0.5 hover:bg-rail-forest hover:shadow-[0_16px_30px_-16px_rgba(16,61,48,0.9)] focus-visible:border-rail-forest focus-visible:ring-2 focus-visible:ring-rail-forest focus-visible:ring-offset-2 focus-visible:ring-offset-rail-cream disabled:pointer-events-none disabled:opacity-60 disabled:hover:translate-y-0"
      )}
    >
      {loading ? (
        <LoaderCircle
          aria-hidden="true"
          strokeWidth={2}
          className="size-4.5 animate-spin motion-reduce:animate-none"
        />
      ) : null}
      {loading ? loadingText : children}
    </button>
  )
}
