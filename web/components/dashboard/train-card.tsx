import type { ReactNode } from "react"
import { ArrowRight, Clock3, TrainFront } from "lucide-react"

import type { DashboardTrain } from "@/lib/server/trains"

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
]

/**
 * Formats the stored `YYYY-MM-DDTHH:MM` string directly.
 * Parsing it as a Date would shift it into the server's timezone.
 */
function formatDateTime(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(value)

  if (!match) {
    return value
  }

  const [, year, month, day, hour, minute] = match
  const monthLabel = MONTHS[Number(month) - 1] ?? month

  return `${Number(day)} ${monthLabel} ${year} · ${hour}:${minute}`
}

export function TrainCard({
  train,
  action,
}: {
  train: DashboardTrain
  action?: ReactNode
}) {
  const isPending = train.status === "PENDING"

  return (
    <article className="flex h-full flex-col rounded-2xl border border-rail-forest/12 bg-white/60 p-5 shadow-[0_24px_60px_-42px_rgba(16,61,48,0.45)]">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-rail-green/10 text-rail-green">
            <TrainFront
              aria-hidden="true"
              className="size-5"
              strokeWidth={1.75}
            />
          </span>

          <div className="min-w-0">
            <h3 className="truncate font-display text-lg font-semibold text-rail-forest">
              {train.trainName}
            </h3>
            <p className="mt-0.5 flex items-center gap-1.5 text-sm text-rail-ink/65">
              <span className="truncate">{train.origin}</span>
              <ArrowRight
                aria-hidden="true"
                className="size-3.5 shrink-0 text-rail-green"
                strokeWidth={1.9}
              />
              <span className="truncate">{train.destination}</span>
            </p>
          </div>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-rail-forest/15 bg-rail-cream/70 px-2.5 py-1 text-[0.6875rem] font-semibold tracking-[0.08em] text-rail-forest uppercase">
          <span
            aria-hidden="true"
            className={
              isPending
                ? "size-1.5 rounded-full bg-amber-500"
                : "size-1.5 rounded-full bg-rail-green"
            }
          />
          {isPending ? "Pending" : "Live"}
        </span>
      </div>

      <dl className="mt-4 grid gap-2 rounded-xl border border-rail-forest/10 bg-rail-cream/40 px-4 py-3 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-[0.6875rem] font-semibold tracking-[0.08em] text-rail-ink/50 uppercase">
            Departure
          </dt>
          <dd className="mt-0.5 flex items-center gap-1.5 text-rail-ink/75">
            <Clock3
              aria-hidden="true"
              className="size-3.5 shrink-0 text-rail-green"
              strokeWidth={1.9}
            />
            {formatDateTime(train.departureTime)}
          </dd>
        </div>

        <div>
          <dt className="text-[0.6875rem] font-semibold tracking-[0.08em] text-rail-ink/50 uppercase">
            Arrival
          </dt>
          <dd className="mt-0.5 flex items-center gap-1.5 text-rail-ink/75">
            <Clock3
              aria-hidden="true"
              className="size-3.5 shrink-0 text-rail-green"
              strokeWidth={1.9}
            />
            {formatDateTime(train.arrivalTime)}
          </dd>
        </div>
      </dl>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-rail-forest/10 pt-4">
        <p className="text-sm text-rail-ink/70">
          <span className="font-semibold text-rail-forest">
            BDT {train.fare.toLocaleString("en-US")}
          </span>
          <span aria-hidden="true" className="text-rail-ink/40">
            {" "}
            ·{" "}
          </span>
          {train.capacity} seats
        </p>

        {action}
      </div>
    </article>
  )
}
