import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { Clock3 } from "lucide-react"

import { getSessionUser } from "@/lib/server/session"

export const metadata: Metadata = {
  title: "Trains — Dashboard",
}

export default async function DashboardTrainsPage() {
  const user = await getSessionUser()

  if (!user || (user.role !== "OPERATOR" && user.role !== "ADMIN")) {
    redirect("/login")
  }

  const isAdmin = user.role === "ADMIN"

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[0.6875rem] font-semibold tracking-[0.16em] text-rail-green/75 uppercase">
          Trains
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-rail-forest sm:text-4xl">
          {isAdmin ? "All trains" : "Manage trains"}
        </h1>
        <p className="mt-3 max-w-2xl text-[0.9375rem] leading-7 text-rail-ink/70">
          {isAdmin
            ? "Review live trains and trains waiting for approval. Actions will be connected when the backend is implemented."
            : "Create and manage train schedules and fares. Editing and saving will be connected when the backend is implemented."}
        </p>
      </div>

      {isAdmin ? (
        <section
          aria-labelledby="pending-trains-heading"
          className="rounded-2xl border border-rail-forest/12 bg-white/60 p-6 shadow-[0_24px_60px_-42px_rgba(16,61,48,0.45)]"
        >
          <div className="flex items-start gap-3">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-rail-green/10 text-rail-green">
              <Clock3
                aria-hidden="true"
                className="size-5"
                strokeWidth={1.75}
              />
            </span>
            <div>
              <h2
                id="pending-trains-heading"
                className="font-display text-xl font-semibold text-rail-forest"
              >
                Pending trains
              </h2>
              <p className="mt-1 text-sm leading-6 text-rail-ink/65">
                Trains awaiting admin approval will appear here. This is a
                frontend placeholder for now — no train data is stored yet.
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-dashed border-rail-forest/20 bg-rail-cream/40 px-5 py-8 text-sm text-rail-ink/60">
            No pending trains.
          </div>
        </section>
      ) : null}

      <section
        aria-labelledby="live-trains-heading"
        className="rounded-2xl border border-rail-forest/12 bg-white/60 p-6 shadow-[0_24px_60px_-42px_rgba(16,61,48,0.45)]"
      >
        <h2
          id="live-trains-heading"
          className="font-display text-xl font-semibold text-rail-forest"
        >
          {isAdmin ? "Live trains" : "Your trains"}
        </h2>
        <p className="mt-1 text-sm leading-6 text-rail-ink/65">
          {isAdmin
            ? "Trains that are currently available to passengers will be listed here."
            : "Trains you create will be listed here once the backend is connected."}
        </p>

        <div className="mt-5 rounded-xl border border-dashed border-rail-forest/20 bg-rail-cream/40 px-5 py-8 text-sm text-rail-ink/60">
          No trains to show yet.
        </div>
      </section>
    </div>
  )
}
