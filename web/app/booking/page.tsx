import type { Metadata } from "next"
import { redirect } from "next/navigation"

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
    passengers?: string
  }>
}

function buildRoutesReturnPath(params: {
  from?: string
  to?: string
  date?: string
  passengers?: string
}) {
  const search = new URLSearchParams()

  if (params.from) search.set("from", params.from)
  if (params.to) search.set("to", params.to)
  if (params.date) search.set("date", params.date)
  if (params.passengers) search.set("passengers", params.passengers)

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

  const returnPath = buildRoutesReturnPath(params)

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
            Select seats
          </h1>
          <p className="mt-3 text-[0.9375rem] leading-7 text-rail-ink/70">
            Booking details will be implemented here.
          </p>
        </div>

        <div className="mt-6 rounded-2xl border border-rail-forest/12 bg-white/65 p-6 text-sm text-rail-ink/75">
          <p>
            <span className="font-medium text-rail-forest">Train ID:</span>{" "}
            {params.trainId ?? "Not selected"}
          </p>
          <p className="mt-2">
            <span className="font-medium text-rail-forest">Passengers:</span>{" "}
            {params.passengers ?? "1"}
          </p>
          <p className="mt-2">
            <span className="font-medium text-rail-forest">Route:</span>{" "}
            {params.from && params.to
              ? `${params.from} to ${params.to}`
              : "Not specified"}
          </p>
          <p className="mt-2">
            <span className="font-medium text-rail-forest">Date:</span>{" "}
            {params.date ?? "Not specified"}
          </p>
          <p className="mt-4">
            <Link
              href={returnPath}
              className="font-medium text-rail-green underline decoration-rail-green/35 underline-offset-4 hover:text-rail-forest"
            >
              Back to Find trains
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}
