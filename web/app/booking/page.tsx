import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { BookingForm } from "@/components/booking/booking-form"
import { getSessionUser } from "@/lib/server/session"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Booking – Bangladesh Railway",
}

type BookingPageProps = {
  searchParams: Promise<{
    trainId?: string
    from?: string
    to?: string
    date?: string
    passengerCount?: string
  }>
}

function buildRoutesReturnPath(params: {
  from?: string
  to?: string
  date?: string
  passengerCount?: string
}) {
  const search = new URLSearchParams()

  if (params.from) search.set("from", params.from)
  if (params.to) search.set("to", params.to)
  if (params.date) search.set("date", params.date)
  if (params.passengerCount) search.set("passengerCount", params.passengerCount)

  const query = search.toString()
  return query ? `/routes?${query}` : "/routes"
}

export default async function BookingPage({ searchParams }: BookingPageProps) {
  const params = await searchParams
  const user = await getSessionUser()

  if (!user) {
    const returnPath = buildRoutesReturnPath(params)
    redirect(`/login?next=${encodeURIComponent(returnPath)}`)
  }

  console.log("Booking page params:", params)
  const returnPath = buildRoutesReturnPath(params)
  const passengerCount = Number(params.passengerCount ?? "1")

  return (
    <main
      id="main-content"
      className="min-h-[calc(100svh-69px)] bg-rail-cream font-ui text-rail-ink lg:min-h-[calc(100svh-79px)]"
    >
      <div className="mx-auto w-full max-w-310 px-5 py-10 sm:px-8 sm:py-12 lg:py-14">
        <div className="max-w-2xl">
          <p className="text-[0.6875rem] font-semibold tracking-[0.16em] text-rail-green/75 uppercase">
            Booking
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-rail-forest sm:text-4xl">
            Passenger details
          </h1>
          <p className="mt-3 text-[0.9375rem] leading-7 text-rail-ink/70">
            Review your details before continuing. You can change the passenger
            name if needed.
          </p>
        </div>

        <div className="mt-8 space-y-4">
          <BookingForm
            defaultPassengerName={user.name}
            passengerCount={passengerCount}
            trainId={params.trainId}
            from={params.from}
            to={params.to}
            date={params.date}
          />

          <p>
            <Link
              href={returnPath}
              className="text-sm font-medium text-rail-green underline decoration-rail-green/35 underline-offset-4 hover:text-rail-forest"
            >
              Back to Find trains
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}
