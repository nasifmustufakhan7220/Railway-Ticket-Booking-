import type { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"

import { BookingForm } from "@/components/booking/booking-form"
import { getSessionUser } from "@/lib/server/session"
import { getTrainByID, type DashboardTrain } from "@/lib/server/trains"

export const metadata: Metadata = {
  title: "Book seats – Bangladesh Railway",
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

function Message({ text }: { text: string }) {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-16">
      <div className="rounded-2xl border border-dashed border-rail-forest/20 bg-white/40 px-6 py-10 text-sm text-rail-ink/70">
        <p>{text}</p>
        <Link
          href="/routes"
          className="mt-4 inline-block font-semibold text-rail-green hover:text-rail-forest"
        >
          Back to train search
        </Link>
      </div>
    </main>
  )
}

export default async function BookingPage({ searchParams }: BookingPageProps) {
  const user = await getSessionUser()
  if (!user) {
    redirect("/login")
  }

  const params = await searchParams

  const trainId = params.trainId
  if (!trainId) {
    return <Message text="No train selected." />
  }

  let train: DashboardTrain | null = null
  try {
    train = await getTrainByID(trainId)
  } catch {
    return <Message text="Could not load this train. Please try again." />
  }

  if (!train || train.status !== "ACCEPTED") {
    return <Message text="This train is not available for booking." />
  }

  const requested = Number(params.passengerCount)
  const initialPassengerCount =
    Number.isInteger(requested) && requested >= 1 ? requested : 1

  return (
    <main className="w-full px-4 py-12">
      <BookingForm
        trainId={train._id}
        trainName={train.trainName}
        origin={train.origin}
        destination={train.destination}
        departureTime={train.departureTime}
        arrivalTime={train.arrivalTime}
        fare={train.fare}
        remainingSeats={Math.max(0, train.capacity - train.confirmedCount)}
        initialPassengerCount={initialPassengerCount}
        defaultFirstName={user.name !== user.email ? user.name : ""}
      />
    </main>
  )
}
