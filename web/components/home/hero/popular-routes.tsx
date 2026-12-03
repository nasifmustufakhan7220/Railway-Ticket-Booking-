import { ArrowRight } from "lucide-react"

import { cn } from "@/lib/utils"

import { POPULAR_ROUTES, type PopularRoute } from "./constants"
import { focusRing } from "./styles"

export function PopularRoutes({
  onSelectRoute,
}: {
  onSelectRoute: (route: PopularRoute) => void
}) {
  return (
    <section
      aria-labelledby="popular-routes-heading"
      className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-5"
    >
      <h2
        id="popular-routes-heading"
        className="font-display text-[0.9375rem] font-semibold tracking-[-0.01em] text-rail-forest"
      >
        Popular routes
      </h2>
      <p id="popular-routes-help" className="sr-only">
        Selecting a route fills the from and to stations.
      </p>
      <ul className="flex flex-wrap gap-x-5 gap-y-1">
        {POPULAR_ROUTES.map((route) => (
          <li key={`${route.from}-${route.to}`}>
            <button
              type="button"
              onClick={() => onSelectRoute(route)}
              aria-describedby="popular-routes-help"
              className={cn(
                "group inline-flex min-h-8 items-center gap-1.5 border-b border-dashed border-rail-forest/20 pb-1 text-[0.875rem] font-medium text-rail-ink/70 transition-colors hover:border-solid hover:border-rail-green/50 hover:text-rail-forest",
                focusRing
              )}
            >
              <span>{route.from}</span>
              <ArrowRight
                aria-hidden="true"
                strokeWidth={2}
                className="size-3.5 text-rail-orange transition-transform group-hover:translate-x-0.5"
              />
              <span>{route.to}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
