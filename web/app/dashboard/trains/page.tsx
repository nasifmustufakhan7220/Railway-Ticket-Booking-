import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { AcceptTrainButton } from "@/components/dashboard/accept-train-button"
import { TrainCard } from "@/components/dashboard/train-card"
import { TrainManageActions } from "@/components/dashboard/train-manage-actions"
import { getSessionUser } from "@/lib/server/session"
import { listTrains, type DashboardTrain } from "@/lib/server/trains"

export const metadata: Metadata = {
  title: "Trains – Dashboard",
}

export default async function DashboardTrainsPage() {
  const user = await getSessionUser()

  if (!user || (user.role !== "OPERATOR" && user.role !== "ADMIN")) {
    redirect("/login")
  }

  const isAdmin = user.role === "ADMIN"

  let pendingTrains: DashboardTrain[] = []
  let liveTrains: DashboardTrain[] = []
  let loadError: string | null = null

  try {
    const trains = await listTrains()

    pendingTrains = trains.filter((train) => train.status === "PENDING")
    liveTrains = trains.filter((train) => train.status === "ACCEPTED")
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
          {isAdmin ? "All trains" : "Manage trains"}
        </h1>
        <p className="mt-3 max-w-2xl text-[0.9375rem] leading-7 text-rail-ink/70">
          {isAdmin
            ? "Review pending submissions and see which trains are already live."
            : "Create train schedules and fares. Accepted trains appear here once an Admin approves them."}
        </p>
      </div>

      {loadError ? (
        <div
          role="alert"
          className="rounded-2xl border border-destructive/25 bg-destructive/4 px-6 py-8 text-sm text-rail-ink/75"
        >
          {loadError}
        </div>
      ) : isAdmin ? (
        <div className="space-y-10">
          <section aria-labelledby="pending-trains-heading">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2
                id="pending-trains-heading"
                className="font-display text-xl font-semibold text-rail-forest"
              >
                Pending trains
              </h2>
              <p className="text-xs tracking-[0.04em] text-rail-ink/50 uppercase">
                {pendingTrains.length}{" "}
                {pendingTrains.length === 1 ? "train" : "trains"}
              </p>
            </div>

            {pendingTrains.length === 0 ? (
              <div className="mt-4 rounded-2xl border border-dashed border-rail-forest/20 bg-white/40 px-6 py-10 text-sm text-rail-ink/60">
                No pending trains. New submissions from Operators will appear
                here.
              </div>
            ) : (
              <ul className="mt-4 grid gap-4 xl:grid-cols-2">
                {pendingTrains.map((train) => (
                  <li key={train._id}>
                    <TrainCard
                      train={train}
                      action={
                        <AcceptTrainButton
                          trainId={train._id}
                          trainName={train.trainName}
                        />
                      }
                    />
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section aria-labelledby="live-trains-heading">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2
                id="live-trains-heading"
                className="font-display text-xl font-semibold text-rail-forest"
              >
                Live trains
              </h2>
              <p className="text-xs tracking-[0.04em] text-rail-ink/50 uppercase">
                {liveTrains.length}{" "}
                {liveTrains.length === 1 ? "train" : "trains"}
              </p>
            </div>

            {liveTrains.length === 0 ? (
              <div className="mt-4 rounded-2xl border border-dashed border-rail-forest/20 bg-white/40 px-6 py-10 text-sm text-rail-ink/60">
                No live trains yet. Accepted trains will appear here.
              </div>
            ) : (
              <ul className="mt-4 grid gap-4 xl:grid-cols-2">
                {liveTrains.map((train) => (
                  <li key={train._id}>
                    <TrainCard train={train} />
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      ) : (
        <section aria-labelledby="live-trains-heading">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2
              id="live-trains-heading"
              className="font-display text-xl font-semibold text-rail-forest"
            >
              Live trains
            </h2>
            <p className="text-xs tracking-[0.04em] text-rail-ink/50 uppercase">
              {liveTrains.length}{" "}
              {liveTrains.length === 1 ? "train" : "trains"}
            </p>
          </div>

          {liveTrains.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-rail-forest/20 bg-white/40 px-6 py-10 text-sm text-rail-ink/60">
              No live trains yet. Trains accepted by an Admin will appear here.
            </div>
          ) : (
            <ul className="mt-4 grid gap-4 xl:grid-cols-2">
              {liveTrains.map((train) => (
                <li key={train._id}>
                  <TrainCard
                    train={train}
                    action={<TrainManageActions trainName={train.trainName} />}
                  />
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  )
}
