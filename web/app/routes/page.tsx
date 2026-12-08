import type { Metadata } from "next"

import { BookingSearch } from "@/components/home/hero/booking-search"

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
    passengers?: string
  }>
}

export default async function FindTrainsPage({
  searchParams,
}: FindTrainsPageProps) {
  const params = await searchParams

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
          initialPassengers={params.passengers}
        />
      </div>
    </main>
  )
}
