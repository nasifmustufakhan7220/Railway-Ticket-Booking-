import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { TrainCard } from "@/components/dashboard/train-card"
import { getSessionUser } from "@/lib/server/session"
import { listTrains, type DashboardTrain } from "@/lib/server/trains"

export const metadata: Metadata = {
  title: "Pending trains – Dashboard",
}

export default async function PendingTrainsPage() {
  const user = await getSessionUser()

  if (!user || user.role !== "OPERATOR") {
    redirect("/login")
  }

  let pendingTrains: DashboardTrain[] = []
  let loadError: string | null = null

  try {
    const trains = await listTrains()
    pendingTrains = trains.filter((train) => train.status === "PENDING")
  } catch {
    loadError =
      "We could not load trains right now. Check that the API server is running, then refresh this page."
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[0.6875rem] font-semibold tracking-[0.16em] text-rail-green/75 uppercase">
          Trains
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-rail-forest sm:text-4xl">
          Pending trains
        </h1>
        <p className="mt-3 max-w-2xl text-[0.9375rem] leading-7 text-rail-ink/70">
          Trains you created that are waiting for Admin approval. Once accepted,
          they move to Manage trains automatically.
        </p>
      </div>

      {loadError ? (
        <div
          role="alert"
          className="rounded-2xl border border-destructive/25 bg-destructive/4 px-6 py-8 text-sm text-rail-ink/75"
        >
          {loadError}
        </div>
      ) : (
        <section aria-labelledby="pending-trains-heading">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2
              id="pending-trains-heading"
              className="font-display text-xl font-semibold text-rail-forest"
            >
              Awaiting approval
            </h2>
            <p className="text-xs tracking-[0.04em] text-rail-ink/50 uppercase">
              {pendingTrains.length}{" "}
              {pendingTrains.length === 1 ? "train" : "trains"}
            </p>
          </div>

          {pendingTrains.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-rail-forest/20 bg-white/40 px-6 py-10 text-sm text-rail-ink/60">
              No pending trains. When you create a train, it will appear here
              until an Admin accepts it.
            </div>
          ) : (
            <ul className="mt-4 grid gap-4 xl:grid-cols-2">
              {pendingTrains.map((train) => (
                <li key={train._id}>
                  <TrainCard train={train} />
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  )
}
