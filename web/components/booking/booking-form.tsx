"use client"

import { createBooking } from "@/lib/server/booking"
import { useRouter } from "next/navigation"
import { useState } from "react"

export type BookingFormProps = {
  trainId: string
  trainName: string
  origin: string
  destination: string
  departureTime: string
  arrivalTime: string
  fare: number
  remainingSeats: number
  initialPassengerCount: number
  defaultFirstName?: string
}

function formatFare(amount: number) {
  return new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(amount)
}

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("en-BD", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value))
}

export function BookingForm({
  trainId,
  trainName,
  origin,
  destination,
  departureTime,
  arrivalTime,
  fare,
  remainingSeats,
  initialPassengerCount,
  defaultFirstName = "",
}: BookingFormProps) {
  const maxCount = Math.max(remainingSeats, 0)
  const [quantity, setQuantity] = useState(() =>
    Math.min(Math.max(initialPassengerCount, 1), Math.max(maxCount, 1)),
  )
  // Prothom field e login kora user er name, baki gulo khali (manually lekha hobe)
  const [passengerNames, setPassengerNames] = useState<string[]>(() =>
    Array.from({ length: quantity }, (_, i) => (i === 0 ? defaultFirstName : "")),
  );

  const router = useRouter();
  const [pending, setPending] = useState(false)

  const soldOut = maxCount === 0
  const total = fare * quantity

  // Seat count change hole name field er sonkhao change hobe (typed name gulo thakbe)
  function changeQuantity(next: number) {
    setQuantity(next)
    setPassengerNames((names) =>
      Array.from({ length: next }, (_, i) => names[i] ?? ""),
    )
  }

 function changeName(index: number, value: string) {
    setPassengerNames((names) =>
      names.map((name, i) => (i === index ? value : name)),
    )
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setPending(true)
    try {
      const names = passengerNames.map((name) => name.trim())
      const result = await createBooking({ trainId, quantity, passengerNames: names });
      if(result.ok){
        router.push(`/payment/${result.data.bookingId}`);
        return;
      }
    } finally {
      setPending(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto grid w-full max-w-4xl gap-6 lg:grid-cols-[1fr_20rem]"
    >
      {/* Journey summary */}
      <section className="rounded-2xl border border-rail-forest/12 bg-white/65 p-6 shadow-[0_20px_50px_-38px_rgba(16,61,48,0.45)]">
        <p className="text-[0.6875rem] font-semibold tracking-[0.12em] text-rail-ink/50 uppercase">
          Your journey
        </p>
        <h1 className="mt-2 font-display text-2xl font-semibold tracking-[-0.01em] text-rail-forest">
          {trainName}
        </h1>
        <p className="mt-1 text-sm text-rail-ink/65">
          {origin} to {destination}
        </p>

        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-[0.6875rem] font-semibold tracking-[0.12em] text-rail-ink/50 uppercase">
              Departure
            </dt>
            <dd className="mt-1 text-sm text-rail-ink/80">
              {formatDateTime(departureTime)}
            </dd>
          </div>
          <div>
            <dt className="text-[0.6875rem] font-semibold tracking-[0.12em] text-rail-ink/50 uppercase">
              Arrival
            </dt>
            <dd className="mt-1 text-sm text-rail-ink/80">
              {formatDateTime(arrivalTime)}
            </dd>
          </div>
          <div>
            <dt className="text-[0.6875rem] font-semibold tracking-[0.12em] text-rail-ink/50 uppercase">
              Fare per seat
            </dt>
            <dd className="mt-1 text-sm text-rail-ink/80">{formatFare(fare)}</dd>
          </div>
          <div>
            <dt className="text-[0.6875rem] font-semibold tracking-[0.12em] text-rail-ink/50 uppercase">
              Remaining seats
            </dt>
            <dd className="mt-1 text-sm text-rail-ink/80">
              {maxCount}{" "}
              <span className="text-rail-ink/50">(advisory until payment)</span>
            </dd>
          </div>
        </dl>

        {/* Seat quantity stepper */}
        <div className="mt-6 border-t border-rail-forest/10 pt-6">
          <label
            htmlFor="quantity"
            className="text-sm font-semibold text-rail-forest"
          >
            Number of seats
          </label>
          <div className="mt-3 flex items-center gap-3">
            <button
              type="button"
              aria-label="Decrease seats"
              disabled={soldOut || quantity <= 1}
              onClick={() => changeQuantity(quantity - 1)}
              className="size-10 rounded-xl border border-rail-forest/20 text-lg font-semibold text-rail-forest transition-colors hover:bg-rail-green/8 disabled:opacity-40"
            >
              −
            </button>
            <output
              id="quantity"
              aria-live="polite"
              className="w-10 text-center text-lg font-semibold text-rail-ink"
            >
              {soldOut ? 0 : quantity}
            </output>
            <button
              type="button"
              aria-label="Increase seats"
              disabled={soldOut || quantity >= maxCount}
              onClick={() => changeQuantity(quantity + 1)}
              className="size-10 rounded-xl border border-rail-forest/20 text-lg font-semibold text-rail-forest transition-colors hover:bg-rail-green/8 disabled:opacity-40"
            >
              +
            </button>
          </div>
        </div>

        {/* Passenger names: one field per seat */}
        {!soldOut && (
          <fieldset className="mt-6 border-t border-rail-forest/10 pt-6">
            <legend className="text-sm font-semibold text-rail-forest">
              Passenger {quantity === 1 ? "name" : "names"}
            </legend>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              {passengerNames.map((name, index) => (
                <div key={index}>
                  <label
                    htmlFor={`passenger-${index}`}
                    className="text-[0.6875rem] font-semibold tracking-[0.12em] text-rail-ink/50 uppercase"
                  >
                    Passenger {index + 1}
                  </label>
                  <input
                    id={`passenger-${index}`}
                    type="text"
                    required
                    autoComplete={index === 0 ? "name" : "off"}
                    value={name}
                    onChange={(e) => changeName(index, e.target.value)}
                    placeholder="Full name"
                    className="mt-1 h-10 w-full rounded-xl border border-rail-forest/20 bg-white/80 px-3 text-sm text-rail-ink outline-none focus-visible:border-rail-green focus-visible:ring-2 focus-visible:ring-rail-green/20"
                  />
                </div>
              ))}
            </div>
          </fieldset>
        )}
      </section>

      {/* Price summary + confirm */}
      <aside className="h-fit rounded-2xl border border-rail-forest/12 bg-white/65 p-6 shadow-[0_20px_50px_-38px_rgba(16,61,48,0.45)] lg:sticky lg:top-24">
        <p className="text-[0.6875rem] font-semibold tracking-[0.12em] text-rail-ink/50 uppercase">
          Price summary
        </p>
        <div className="mt-4 flex justify-between text-sm text-rail-ink/75">
          <span>
            {formatFare(fare)} × {soldOut ? 0 : quantity}
          </span>
          <span>{formatFare(soldOut ? 0 : total)}</span>
        </div>
        <div className="mt-4 flex justify-between border-t border-rail-forest/10 pt-4 font-semibold text-rail-forest">
          <span>Total</span>
          <span>{formatFare(soldOut ? 0 : total)}</span>
        </div>

        <button
          type="submit"
          disabled={soldOut || pending}
          className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-xl bg-rail-green px-5 text-sm font-semibold text-rail-cream transition-colors hover:bg-rail-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rail-green disabled:opacity-50"
        >
          {soldOut ? "Sold out" : pending ? "Processing…" : "Booking Confirm"}
        </button>

        <p className="mt-3 text-xs text-rail-ink/55">
          Seats are not held. Your booking is confirmed only after payment
          succeeds.
        </p>
      </aside>
    </form>
  )
}
