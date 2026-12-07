import type { Metadata } from "next"
import { Search } from "lucide-react"

export const metadata: Metadata = {
  title: "Find trains — Bangladesh Railway",
  description:
    "Search intercity trains by origin, destination, and travel date.",
}

export default function FindTrainsPage() {
  return (
    <main
      id="main-content"
      className="min-h-[calc(100svh-69px)] bg-rail-cream font-ui text-rail-ink lg:min-h-[calc(100svh-79px)]"
    >
      <div className="mx-auto w-full max-w-310 px-5 py-10 sm:px-8 sm:py-12 lg:py-14">
        <div className="max-w-2xl">
          <p className="text-[0.6875rem] font-semibold tracking-[0.16em] text-rail-green/75 uppercase">
            Find trains
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-rail-forest sm:text-4xl">
            Train search
          </h1>
          <p className="mt-3 text-[0.9375rem] leading-7 text-rail-ink/70">
            Search is public: anyone can look up a train and check the route
            without signing in. Train search will be implemented here.
          </p>
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-dashed border-rail-forest/20 bg-white/40 px-6 py-10 text-sm text-rail-ink/60">
          <Search
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0 text-rail-green"
            strokeWidth={1.9}
          />
          <p>Search tools are not available yet.</p>
        </div>
      </div>
    </main>
  )
}
