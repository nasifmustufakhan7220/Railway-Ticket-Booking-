import type { Metadata } from "next"
import Link from "next/link"

import { BookingSearch } from "@/components/home/hero/booking-search"
import { listPublicTrains, type DashboardTrain } from "@/lib/server/trains"

export const metadata: Metadata = {
  title: "Find trains – Bangladesh Railway",
  description:
    "Search intercity trains by origin, destination, and travel date.",
}

type FindTrainsPageProps = {
  searchParams: Promise<{
    from?: string
    to?: string
    date?: string
    passengerCount?: string
  }>
}

export function formatDateTime(value: string) {
  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return value
  }

  return new Intl.DateTimeFormat("en-BD", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Dhaka",
  }).format(date)
}

function formatFare(fare: number) {
  return `BDT ${fare.toLocaleString("en-BD")}`
}

function remainingSeats(train: DashboardTrain) {
  return Math.max(0, train.capacity - train.confirmedCount)
}

export default async function FindTrainsPage({
  searchParams,
}: FindTrainsPageProps) {
  const params = await searchParams
  const hasSearch = Boolean(params.from && params.to && params.date)

  let trains: DashboardTrain[] = []
  let loadError: string | null = null

  try {
    trains = await listPublicTrains({
      from: params.from,
      to: params.to,
      date: params.date,
      passengerCount: params.passengerCount,
    })
    console.log("Trains loaded:", params.passengerCount)
  } catch {
    loadError =
      "We could not load trains right now. Check that the API server is running, then refresh this page."
  }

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
            without signing in.
          </p>
        </div>

        <BookingSearch
          initialFrom={params.from}
          initialTo={params.to}
          initialDate={params.date}
          initialPassengerCount={params.passengerCount}
        />

        <section aria-labelledby="train-results-heading" className="mt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2
                id="train-results-heading"
                className="font-display text-xl font-semibold text-rail-forest"
              >
                {hasSearch ? "Search results" : "Available trains"}
              </h2>
              <p className="mt-1 text-sm text-rail-ink/60">
                {hasSearch
                  ? `Showing accepted trains for ${params.from} to ${params.to} on ${params.date}.`
                  : "All accepted trains currently available for booking search."}
              </p>
            </div>
            <p className="text-xs tracking-[0.04em] text-rail-ink/50 uppercase">
              {trains.length} {trains.length === 1 ? "train" : "trains"}
            </p>
          </div>

          {loadError ? (
            <div
              role="alert"
              className="mt-4 rounded-2xl border border-destructive/25 bg-destructive/4 px-6 py-8 text-sm text-rail-ink/75"
            >
              {loadError}
            </div>
          ) : trains.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-rail-forest/20 bg-white/40 px-6 py-10 text-sm text-rail-ink/60">
              {hasSearch
                ? "No trains found for the selected route and date."
                : "No accepted trains are available right now."}
            </div>
          ) : (
            <ul className="mt-4 grid gap-4 xl:grid-cols-2">
              {trains.map((train) => {
                const seatsLeft = remainingSeats(train)

                return (
                  <li key={train._id}>
                    <article className="rounded-2xl border border-rail-forest/12 bg-white/65 p-5 shadow-[0_20px_50px_-38px_rgba(16,61,48,0.45)]">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="font-display text-xl font-semibold tracking-[-0.01em] text-rail-forest">
                            {train.trainName}
                          </p>
                          <p className="mt-1 text-sm text-rail-ink/65">
                            {train.origin} to {train.destination}
                          </p>
                        </div>
                        <p className="rounded-full bg-rail-green/8 px-3 py-1 text-sm font-semibold text-rail-forest">
                          {formatFare(train.fare)}
                        </p>
                      </div>

                      <dl className="mt-5 grid gap-4 sm:grid-cols-2">
                        <div>
                          <dt className="text-[0.6875rem] font-semibold tracking-[0.12em] text-rail-ink/50 uppercase">
                            Departure
                          </dt>
                          <dd className="mt-1 text-sm text-rail-ink/80">
                            {formatDateTime(train.departureTime)}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[0.6875rem] font-semibold tracking-[0.12em] text-rail-ink/50 uppercase">
                            Arrival
                          </dt>
                          <dd className="mt-1 text-sm text-rail-ink/80">
                            {formatDateTime(train.arrivalTime)}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[0.6875rem] font-semibold tracking-[0.12em] text-rail-ink/50 uppercase">
                            Remaining seats
                          </dt>
                          <dd className="mt-1 text-sm text-rail-ink/80">
                            {seatsLeft}{" "}
                            <span className="text-rail-ink/50">
                              (advisory until payment)
                            </span>
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[0.6875rem] font-semibold tracking-[0.12em] text-rail-ink/50 uppercase">
                            Capacity
                          </dt>
                          <dd className="mt-1 text-sm text-rail-ink/80">
                            {train.capacity}
                          </dd>
                        </div>
                      </dl>

                      <div className="mt-5 flex justify-end border-t border-rail-forest/10 pt-4">
                        <Link
                          href={`/booking?${new URLSearchParams({
                            trainId: train._id,
                            ...(params.from ? { from: params.from } : {}),
                            ...(params.to ? { to: params.to } : {}),
                            ...(params.date ? { date: params.date } : {}),
                            ...(params.passengerCount ? { passengerCount: params.passengerCount } : {}),
                          }).toString()}`}
                          className="inline-flex h-10 items-center justify-center rounded-xl bg-rail-green px-5 text-sm font-semibold text-rail-cream transition-colors hover:bg-rail-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rail-green"
                        >
                          Select seats
                        </Link>
                      </div>
                    </article>
                  </li>
                )
              })}
            </ul>
          )}
        </section>
      </div>
    </main>
  )
}
